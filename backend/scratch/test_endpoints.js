import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import FormData from 'form-data';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5000;
const BASE_URL = `http://localhost:${PORT}/api`;

const testData = {
  name: "Test Analyst",
  email: `analyst.${Math.floor(Math.random() * 10000)}@enterprise.com`,
  password: "SecurePassword123",
  scanUrl: "https://secure-login-paypal-alert-billing.cc/signin"
};

async function runTests() {
  console.log("==========================================");
  console.log("   PhishGuard AI Backend Integration Test ");
  console.log("==========================================\n");

  let token = "";
  let scanId = "";
  let incidentId = "";

  try {
    // 1. Test Server Health Check
    console.log("[-] Testing server health status...");
    const health = await axios.get(`http://localhost:${PORT}/health`);
    console.log(`[+] Health check: ${health.data.status} (Uptime: ${health.data.uptime.toFixed(1)}s)\n`);

    // 2. Test Registration Endpoint
    console.log("[-] Registering a new security analyst user...");
    const regRes = await axios.post(`${BASE_URL}/auth/register`, {
      name: testData.name,
      email: testData.email,
      password: testData.password
    });
    console.log(`[+] User Registered: ${regRes.data.user.email}`);
    token = regRes.data.token;
    console.log(`[+] JWT Token Issued: ${token.substring(0, 30)}...\n`);

    // Setup authorized header config
    const authConfig = {
      headers: {
        Authorization: `Bearer ${token}`
      }
    };

    // 3. Test Login Endpoint
    console.log("[-] Verifying login credentials...");
    const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
      email: testData.email,
      password: testData.password
    });
    console.log(`[+] Login Successful: Welcome ${loginRes.data.user.name}\n`);

    // 4. Test URL Scanning Pipeline
    console.log(`[-] Submitting target URL for scan: ${testData.scanUrl}`);
    console.log("[!] Please wait... performing parallel VirusTotal, URLScan, PhishTank lookup and Gemini lexical/vision assessment...");
    const scanRes = await axios.post(`${BASE_URL}/scan/url`, {
      url: testData.scanUrl
    }, authConfig);

    const scan = scanRes.data.scan;
    scanId = scan._id;
    console.log(`[+] Scan Finished!`);
    console.log(`    - Resolved Domain: ${scan.domainMetadata.hostname}`);
    console.log(`    - Fusion Risk Index: ${scan.riskScore}%`);
    console.log(`    - Engine Verdict: ${scan.verdict}`);
    console.log(`    - Confidence Rating: ${scan.confidence}%`);
    console.log(`    - Identified Indicators: ${scan.indicators.join(', ')}\n`);

    // 5. Test PDF Report Generation
    console.log(`[-] Fetching PDF Incident Report for Scan ID: ${scanId}`);
    const pdfRes = await axios.get(`${BASE_URL}/report/${scanId}/pdf`, {
      ...authConfig,
      responseType: 'arraybuffer'
    });
    
    const reportsDir = path.join(__dirname, 'reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir);
    }
    const pdfPath = path.join(reportsDir, `PG-Report-${scan.domainMetadata.hostname}.pdf`);
    fs.writeFileSync(pdfPath, Buffer.from(pdfRes.data));
    console.log(`[+] PDF Report generated and saved successfully to:`);
    console.log(`    ${pdfPath}\n`);

    // 6. Test Screenshot/Image Upload Scanner
    console.log("[-] Testing binary image upload scanner...");
    // Create a dummy image file for upload testing
    const dummyImgPath = path.join(__dirname, 'dummy-screenshot.png');
    fs.writeFileSync(dummyImgPath, Buffer.from('dummy image data'));

    const form = new FormData();
    form.append('image', fs.createReadStream(dummyImgPath));
    form.append('url', testData.scanUrl);

    const imgRes = await axios.post(`${BASE_URL}/scan/image`, form, {
      headers: {
        ...authConfig.headers,
        ...form.getHeaders()
      }
    });

    console.log(`[+] Image Scan complete!`);
    console.log(`    - Mimicry Ratio: ${imgRes.data.mimicryPercentage}%`);
    console.log(`    - Visual Verdict: ${imgRes.data.verdict}`);
    console.log(`    - Screenshot Location: ${imgRes.data.screenshotUrl}\n`);
    
    // Clean up temporary dummy file
    if (fs.existsSync(dummyImgPath)) fs.unlinkSync(dummyImgPath);

    // 7. Test Escalation to Incident
    console.log("[-] Escalating phishing detection to open Incident Ticket...");
    const incRes = await axios.post(`${BASE_URL}/report/${scanId}/incident`, {
      severity: "high"
    }, authConfig);

    const incident = incRes.data.incident;
    incidentId = incident._id;
    console.log(`[+] Escalation Successful:`);
    console.log(`    - Ticket ID: ${incidentId}`);
    console.log(`    - Status: ${incident.status}`);
    console.log(`    - Severity: ${incident.severity}`);
    console.log(`    - Impersonated Brand: ${incident.targetBrand}\n`);

    // 8. Test Incident Status Update & Commenting
    console.log(`[-] Appending analyst updates and marking incident as RESOLVED...`);
    const updateRes = await axios.put(`${BASE_URL}/report/incidents/${incidentId}`, {
      status: "resolved",
      comment: "Upstream hosting ISP abuse desks contacted. Phishing DNS record is locked and site disabled. Resolving ticket."
    }, authConfig);

    console.log(`[+] Ticket updated successfully:`);
    console.log(`    - New Status: ${updateRes.data.incident.status}`);
    console.log(`    - Notes Log Count: ${updateRes.data.incident.notes.length}`);
    console.log(`    - Analyst Comment: "${updateRes.data.incident.notes[1].comment}"\n`);

    // 9. Test Dashboard Stats
    console.log("[-] Retrieving operational dashboard statistics...");
    const statsRes = await axios.get(`${BASE_URL}/dashboard/stats`, authConfig);
    console.log(`[+] Dashboard Stats retrieved:`);
    console.log(`    - Total scans recorded: ${statsRes.data.stats.totalScans}`);
    console.log(`    - Phishing counts: ${statsRes.data.stats.phishingCount}`);
    console.log(`    - Suspicious counts: ${statsRes.data.stats.suspiciousCount}`);
    console.log(`    - Safe counts: ${statsRes.data.stats.safeCount}`);
    console.log(`    - Recent incident tickets: ${statsRes.data.stats.recentIncidents.length}\n`);

    console.log("==========================================");
    console.log("   ALL INTEGRATION TESTS PASSED SUCCESSFULLY!  ");
    console.log("==========================================");

  } catch (error) {
    console.error("\n[x] INTEGRATION TEST FAILED!");
    if (error.response) {
      console.error(`Status Code: ${error.response.status}`);
      console.error(`Message: ${JSON.stringify(error.response.data || error.message)}`);
    } else {
      console.error(`Error details: ${error.message}`);
    }
    console.log("\nMake sure your Express server is running (e.g., node server.js) and MongoDB is active.");
  }
}

// Execute tests
runTests();
