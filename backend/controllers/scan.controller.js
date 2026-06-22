import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import axios from 'axios';
import ScanHistory from '../models/ScanHistory.js';
import { checkVirusTotal } from '../services/virustotal.service.js';
import { checkURLScan } from '../services/urlscan.service.js';
import { checkPhishTank } from '../services/phishtank.service.js';
import { lookupDomainMetadata, analyzeLexicalGemini } from '../services/gemini.service.js';
import { analyzeScreenshotVision } from '../services/vision.service.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Handle URL Scanning Action
 * @route POST /api/scan/url
 */
export const scanUrl = async (req, res, next) => {
  try {
    const { url } = req.body;
    const userId = req.user ? req.user._id : null;

    console.log(`[Scan Controller] Initiating scan for URL: ${url}`);

    // 1. Domain Metadata & DNS Lookup (RDAP)
    let hostname = url;
    try {
      const parsed = new URL(url.startsWith('http') ? url : `http://${url}`);
      hostname = parsed.hostname;
    } catch (e) {
      hostname = url.split('/')[0];
    }

    const domainMetadata = await lookupDomainMetadata(hostname);

    // 2. Parallel Threat Intelligence Feed Checks
    const [vtResult, urlScanResult, ptResult] = await Promise.all([
      checkVirusTotal(url),
      checkURLScan(url),
      checkPhishTank(url)
    ]);

    // 3. Gemini Lexical & Content Analysis
    const geminiLexicalResult = await analyzeLexicalGemini(url, domainMetadata);

    // 4. Screenshot Download & Vision Mimicry Analysis
    let screenshotLocalPath = '';
    let finalScreenshotUrl = '';

    if (urlScanResult.screenshotUrl && !urlScanResult.screenshotUrl.includes('unsplash.com')) {
      try {
        console.log(`[Scan Controller] Downloading screenshot from URLScan: ${urlScanResult.screenshotUrl}`);
        const response = await axios({
          url: urlScanResult.screenshotUrl,
          responseType: 'arraybuffer',
          timeout: 10000
        });

        const filename = `screenshot-${Date.now()}-${Math.floor(Math.random() * 1000)}.png`;
        const destPath = path.join(__dirname, '../uploads', filename);
        
        fs.writeFileSync(destPath, Buffer.from(response.data));
        screenshotLocalPath = destPath;
        finalScreenshotUrl = `/uploads/${filename}`;
      } catch (dlErr) {
        console.error(`[Scan Controller] Failed to download URLScan screenshot: ${dlErr.message}`);
      }
    }

    // Run Gemini Vision on the screenshot (or trigger simulation if no image downloaded)
    const visionResult = await analyzeScreenshotVision(screenshotLocalPath, url);
    
    // Set default screenshot URL if none was downloaded
    if (!finalScreenshotUrl) {
      finalScreenshotUrl = urlScanResult.screenshotUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop';
    }

    // 5. AI Risk Scoring Engine Weights Compilation
    // Calculate Threat Intel Score (20% weight)
    const vtScore = Math.min((vtResult.positives / 5) * 100, 100) * 0.40;
    const usScore = (urlScanResult.score || 0) * 0.30;
    const ptScore = (ptResult.isPhishing ? 100 : 0) * 0.30;
    const threatIntelScore = Math.round(vtScore + usScore + ptScore);

    // Calculate Domain Age Score (10% weight)
    let domainAgeScore = 0;
    if (domainMetadata.domainAge && domainMetadata.domainAge !== 'Unknown') {
      const ageStr = domainMetadata.domainAge;
      if (ageStr.includes('Days') || ageStr.includes('Weeks')) {
        const days = parseInt(ageStr);
        if (days <= 30) domainAgeScore = 100;
        else if (days <= 180) domainAgeScore = 50;
      } else if (ageStr.includes('Months')) {
        const months = parseInt(ageStr);
        if (months <= 1) domainAgeScore = 100;
        else if (months <= 6) domainAgeScore = 50;
      }
    } else {
      // Default risk score if domain age is unknown (suspicious/unrated)
      domainAgeScore = 50;
    }

    const nlpScore = geminiLexicalResult.riskScore || 0;
    const visionScore = visionResult.riskScore || 0;

    // Aggregate formula
    const aggregatedScore = Math.round(
      0.40 * nlpScore +
      0.30 * visionScore +
      0.20 * threatIntelScore +
      0.10 * domainAgeScore
    );

    // Final verdict assignment
    let finalVerdict = 'SAFE';
    if (aggregatedScore >= 75) {
      finalVerdict = 'PHISHING';
    } else if (aggregatedScore >= 35) {
      finalVerdict = 'SUSPICIOUS';
    }

    const finalConfidence = Math.round((geminiLexicalResult.confidence + (visionResult.mimicryPercentage > 0 ? 95 : 85)) / 2);

    // Compile Indicators list
    const indicators = [];
    if (vtResult.positives > 0) indicators.push(`Flagged by ${vtResult.positives} VirusTotal vendors`);
    if (ptResult.isPhishing) indicators.push('Blacklisted in PhishTank threat list');
    if (urlScanResult.score > 50) indicators.push(`URLScan risk score indicates danger (${urlScanResult.score})`);
    if (domainAgeScore === 100) indicators.push('Domain registration is under 30 days old');
    if (domainMetadata.hasSensitiveForms) indicators.push('Detected unsecured login credentials harvesting forms');
    
    geminiLexicalResult.findings?.forEach(f => {
      if (f.severity === 'high' && !indicators.includes(f.title)) {
        indicators.push(f.title);
      }
    });
    
    visionResult.indicators?.forEach(ind => {
      if (!indicators.includes(ind)) {
        indicators.push(ind);
      }
    });

    if (indicators.length === 0) {
      indicators.push('No suspicious indicators identified');
    }

    // 6. Build Takedown Remediation template
    const matchedBrandName = visionResult.targetBrand !== 'None' ? visionResult.targetBrand : 'Unknown Service';
    const hostingProvider = urlScanResult.raw?.task?.server || 'Global Infrastructure Host Ltd';
    const abuseEmail = `abuse@${hostingProvider.toLowerCase().replace(/\s+/g, '-')}.com`;
    const incidentTicketRef = `PG-INC-${Math.floor(Math.random() * 90000) + 10000}`;

    const takedownTemplate = `ATTN: Abuse Department - ${hostingProvider}
RE: URGENT PHISHING SUSPENSION ACTION - TICKET #${incidentTicketRef}

PhishGuard AI Threat Intelligence has detected an active, malicious phishing portal hosted on your network.

Infringing URL: ${url}
Target Brand: ${matchedBrandName}
Resolved IP: ${domainMetadata.ipAddress}
Hosting Geolocation: ${domainMetadata.serverCountry}

Real-time vision metrics show a ${visionResult.mimicryPercentage}% brand visual similarity layout match.
Lexical analysis indicates credential-harvesting parameters in direct violation of global cybersecurity regulations and your Terms of Service.

Please investigate and take down this malicious host immediately to safeguard users from credential compromise.

Regards,
PhishGuard AI Incident Response & Takedown Desk
https://phishguard-ai.net/desk`;

    // 7. Persist Scan in MongoDB ScanHistory
    const scanData = {
      url,
      riskScore: aggregatedScore,
      verdict: finalVerdict,
      confidence: finalConfidence,
      indicators,
      nlpAnalysis: {
        score: nlpScore,
        findings: geminiLexicalResult.findings || []
      },
      visionAnalysis: {
        score: visionScore,
        screenshotUrl: finalScreenshotUrl,
        targetBrand: matchedBrandName,
        mimicryPercentage: visionResult.mimicryPercentage || 0,
        regions: visionResult.regions || []
      },
      threatIntel: {
        virusTotal: vtResult,
        urlScan: urlScanResult,
        phishTank: ptResult
      },
      domainMetadata,
      remediationPlan: {
        hostingProvider,
        abuseEmail,
        takedownStatus: 'ready',
        takedownTemplate
      },
      user: userId
    };

    const savedScan = await ScanHistory.create(scanData);

    // Return response in format expected by frontend layout
    res.status(200).json({
      success: true,
      scan: savedScan
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Handle Binary Screenshot Image Scanning Action
 * @route POST /api/scan/image
 */
export const scanImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a screenshot image file (PNG, JPG, JPEG, WEBP).'
      });
    }

    const { url } = req.body;
    console.log(`[Scan Controller] Running vision check on uploaded image file: ${req.file.path}`);

    // Call Gemini Vision Service
    const visionAnalysis = await analyzeScreenshotVision(req.file.path, url || '');

    // Construct response containing image file url and markers
    const relativePath = `/uploads/${req.file.filename}`;

    res.status(200).json({
      success: true,
      verdict: visionAnalysis.riskScore >= 75 ? 'PHISHING' : visionAnalysis.riskScore >= 35 ? 'SUSPICIOUS' : 'SAFE',
      riskScore: visionAnalysis.riskScore,
      mimicryPercentage: visionAnalysis.mimicryPercentage,
      targetBrand: visionAnalysis.targetBrand,
      screenshotUrl: relativePath,
      indicators: visionAnalysis.indicators,
      regions: visionAnalysis.regions
    });

  } catch (error) {
    next(error);
  }
};
