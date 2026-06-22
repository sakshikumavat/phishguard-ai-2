import PDFDocument from 'pdfkit';

/**
 * Generate a PDF Incident Report and pipe it to a writable stream
 * @param {any} scan - The ScanHistory document details
 * @param {NodeJS.WritableStream} writableStream - The stream to pipe the PDF into
 */
export const generatePDFReport = (scan, writableStream) => {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 50,
    info: {
      Title: `PhishGuard AI Incident Report - ${scan.domainMetadata?.hostname || 'Scan'}`,
      Author: 'PhishGuard AI Engine',
      Subject: 'Threat Intelligence & Phishing Analysis Report',
      Keywords: 'phishing, cybersecurity, threat, malware, AI, scan'
    }
  });

  // Pipe output
  doc.pipe(writableStream);

  // Core Theme Colors
  const colors = {
    primary: '#0F172A',      // Dark slate
    secondary: '#3B82F6',    // Blue
    textDark: '#1E293B',     // Slate-800
    textLight: '#64748B',    // Slate-500
    border: '#E2E8F0',       // Light grey border
    danger: '#EF4444',       // Red
    warning: '#F59E0B',      // Yellow
    success: '#10B981',      // Emerald
    bgLight: '#F8FAFC'       // Soft background
  };

  // Determine severity-specific styling
  let verdictColor = colors.success;
  if (scan.verdict === 'PHISHING') verdictColor = colors.danger;
  else if (scan.verdict === 'SUSPICIOUS') verdictColor = colors.warning;

  // --- HEADER SECTION ---
  // Logo placeholder text
  doc.fillColor(colors.secondary)
     .font('Helvetica-Bold')
     .fontSize(20)
     .text('PHISHGUARD AI', 50, 45);
  
  doc.fillColor(colors.textLight)
     .font('Helvetica')
     .fontSize(8)
     .text('ENTERPRISE-GRADE THREAT RECKONING ENGINE', 50, 68);

  // Horizontal divider rule
  doc.moveTo(50, 85).lineTo(545, 85).strokeColor(colors.secondary).lineWidth(1.5).stroke();

  // Document metadata right-aligned
  doc.fillColor(colors.textDark)
     .font('Helvetica-Bold')
     .fontSize(12)
     .text('SECURITY INCIDENT BRIEFING', 350, 45, { align: 'right' });
  
  doc.fillColor(colors.textLight)
     .font('Helvetica')
     .fontSize(9)
     .text(`Generated: ${new Date(scan.createdAt || Date.now()).toUTCString()}`, 350, 60, { align: 'right' });
  
  doc.text(`Scan ID: ${scan._id ? scan._id.toString().substring(0, 18) : 'sim-id'}`, 350, 72, { align: 'right' });

  doc.moveDown(2);

  // --- OVERVIEW SECTION ---
  const currentY = doc.y + 15;
  doc.rect(50, currentY, 495, 85).fill(colors.bgLight);

  // Draw Verdict Box
  doc.rect(55, currentY + 10, 130, 65).fill(verdictColor);
  doc.fillColor('#FFFFFF')
     .font('Helvetica-Bold')
     .fontSize(16)
     .text(scan.verdict, 60, currentY + 22, { width: 120, align: 'center' });
  
  doc.fontSize(9)
     .font('Helvetica')
     .text(`Risk Score: ${scan.riskScore}%`, 60, currentY + 45, { width: 120, align: 'center' });

  // Details next to Verdict Box
  doc.fillColor(colors.textDark)
     .font('Helvetica-Bold')
     .fontSize(11)
     .text('Target Analysis URL:', 200, currentY + 15);
  
  doc.fillColor(colors.secondary)
     .font('Helvetica-Oblique')
     .fontSize(10)
     .text(scan.url, 200, currentY + 30, { width: 330, height: 25, ellipsis: true });
  
  doc.fillColor(colors.textDark)
     .font('Helvetica-Bold')
     .fontSize(10)
     .text('Confidence Score: ', 200, currentY + 60);
  
  doc.fillColor(colors.textLight)
     .font('Helvetica')
     .text(`${scan.confidence}% (Neural consensus index)`, 310, currentY + 60);

  doc.moveDown(6.5);

  // --- METADATA TABLE ---
  doc.fillColor(colors.primary)
     .font('Helvetica-Bold')
     .fontSize(12)
     .text('Host & DNS Registrar Metadata', 50, doc.y);
  
  doc.moveTo(50, doc.y + 4).lineTo(545, doc.y + 4).strokeColor(colors.border).lineWidth(1).stroke();
  doc.moveDown(0.8);

  const tableY = doc.y;
  const tableData = [
    { label: 'Hostname', val: scan.domainMetadata?.hostname || 'Unknown' },
    { label: 'Registrar', val: scan.domainMetadata?.registrar || 'Unknown' },
    { label: 'Registration Date', val: scan.domainMetadata?.registrationDate || 'Unknown' },
    { label: 'Domain Age', val: scan.domainMetadata?.domainAge || 'Unknown' },
    { label: 'IP Address', val: scan.domainMetadata?.ipAddress || 'Unknown' },
    { label: 'Server Geolocation', val: scan.domainMetadata?.serverCountry || 'Unknown' },
    { label: 'SSL Validation Status', val: scan.domainMetadata?.sslStatus || 'Unknown' },
    { label: 'SSL CA Issuer', val: scan.domainMetadata?.sslIssuer || 'Unknown' }
  ];

  // Draw 2-column key-value grid table
  tableData.forEach((row, i) => {
    const rowY = tableY + (i * 20);
    // Alternate row backgrounds
    if (i % 2 === 0) {
      doc.rect(50, rowY, 495, 20).fill(colors.bgLight);
    }
    
    doc.fillColor(colors.textDark)
       .font('Helvetica-Bold')
       .fontSize(9)
       .text(row.label, 60, rowY + 6);
    
    doc.fillColor(colors.textLight)
       .font('Helvetica')
       .fontSize(9)
       .text(row.val, 250, rowY + 6, { width: 280, truncate: true });
  });

  doc.y = tableY + (tableData.length * 20) + 15;

  // --- THREAT INTEGRATION SUMMARY ---
  doc.fillColor(colors.primary)
     .font('Helvetica-Bold')
     .fontSize(12)
     .text('Threat Intelligence Integration Feed', 50, doc.y);
  
  doc.moveTo(50, doc.y + 4).lineTo(545, doc.y + 4).strokeColor(colors.border).lineWidth(1).stroke();
  doc.moveDown(0.8);

  const feedY = doc.y;
  // VirusTotal
  doc.rect(50, feedY, 155, 45).fill(colors.bgLight);
  doc.fillColor(colors.textDark).font('Helvetica-Bold').fontSize(10).text('VirusTotal', 60, feedY + 8);
  const vtDet = scan.threatIntel?.virusTotal?.positives || 0;
  const vtColor = vtDet > 0 ? colors.danger : colors.success;
  doc.fillColor(vtColor).font('Helvetica-Bold').fontSize(11).text(`${vtDet} Detections`, 60, feedY + 23);

  // URLScan
  doc.rect(220, feedY, 155, 45).fill(colors.bgLight);
  doc.fillColor(colors.textDark).font('Helvetica-Bold').fontSize(10).text('URLScan.io', 230, feedY + 8);
  const urlScanScore = scan.threatIntel?.urlScan?.score || 0;
  const usColor = urlScanScore > 50 ? colors.danger : urlScanScore > 20 ? colors.warning : colors.success;
  doc.fillColor(usColor).font('Helvetica-Bold').fontSize(11).text(`Risk: ${urlScanScore}/100`, 230, feedY + 23);

  // PhishTank
  doc.rect(390, feedY, 155, 45).fill(colors.bgLight);
  doc.fillColor(colors.textDark).font('Helvetica-Bold').fontSize(10).text('PhishTank', 400, feedY + 8);
  const ptIsPhish = scan.threatIntel?.phishTank?.isPhishing || false;
  const ptColor = ptIsPhish ? colors.danger : colors.success;
  doc.fillColor(ptColor).font('Helvetica-Bold').fontSize(11).text(ptIsPhish ? 'BLACKLISTED' : 'CLEAN FEED', 400, feedY + 23);

  doc.y = feedY + 60;

  // --- INDICATORS OF COMPROMISE (IOC) ---
  doc.fillColor(colors.primary)
     .font('Helvetica-Bold')
     .fontSize(12)
     .text('Indicators of Compromise & AI Findings', 50, doc.y);
  
  doc.moveTo(50, doc.y + 4).lineTo(545, doc.y + 4).strokeColor(colors.border).lineWidth(1).stroke();
  doc.moveDown(0.8);

  const findingsList = [
    ...(scan.nlpAnalysis?.findings || []),
    ...(scan.visionAnalysis?.regions?.map(r => ({
      category: 'visual',
      severity: r.confidence > 90 ? 'high' : 'medium',
      title: `${r.label} Match`,
      description: r.description
    })) || [])
  ];

  if (findingsList.length === 0) {
    doc.fillColor(colors.textLight)
       .font('Helvetica-Oblique')
       .fontSize(10)
       .text('No critical threat indicators registered.', 60, doc.y);
  } else {
    findingsList.slice(0, 4).forEach((finding) => {
      const startX = doc.x;
      const startY = doc.y;

      let sevColor = colors.success;
      if (finding.severity === 'high') sevColor = colors.danger;
      else if (finding.severity === 'medium') sevColor = colors.warning;

      // Draw dot
      doc.circle(60, startY + 6, 3).fill(sevColor);

      doc.fillColor(colors.textDark)
         .font('Helvetica-Bold')
         .fontSize(9.5)
         .text(`[${finding.category.toUpperCase()}] ${finding.title}`, 75, startY);
      
      doc.fillColor(colors.textLight)
         .font('Helvetica')
         .fontSize(8.5)
         .text(finding.description, 75, startY + 12, { width: 460 });
      
      doc.moveDown(1.6);
    });
  }

  // Add Page Break for Takedown Template & Recommended Actions
  doc.addPage();

  // --- RECOMMENDED REMEDIATION ACTIONS ---
  doc.fillColor(colors.primary)
     .font('Helvetica-Bold')
     .fontSize(14)
     .text('Recommended Takedown & Remediation Actions', 50, 45);

  doc.moveTo(50, 62).lineTo(545, 62).strokeColor(colors.secondary).lineWidth(1.2).stroke();
  doc.moveDown(1);

  doc.fillColor(colors.textDark)
     .font('Helvetica-Bold')
     .fontSize(11)
     .text('Remediation Playbook Checklist:', 50, doc.y);
  
  doc.moveDown(0.5);

  const steps = [
    'Notify Brand Legal Team: Share telemetry and visual saliency screenshot metrics.',
    'Escalate Upstream ISP Abuse Desk: File hosting termination request using the structured email below.',
    'Submit to Public Feeds: Report URL to PhishTank, Google Safe Browsing, and Microsoft SmartScreen.',
    'Establish Perimeter Blocks: Block resolving IP Address on corporate firewalls and mail gateways.'
  ];

  steps.forEach((step, idx) => {
    const sY = doc.y;
    doc.fillColor(colors.secondary).font('Helvetica-Bold').fontSize(11).text(`[${idx+1}]`, 60, sY);
    doc.fillColor(colors.textDark).font('Helvetica').fontSize(10).text(step, 85, sY, { width: 450 });
    doc.moveDown(1.2);
  });

  doc.moveDown(1);

  // --- TAKEDOWN EMAIL TEMPLATE ---
  doc.fillColor(colors.primary)
     .font('Helvetica-Bold')
     .fontSize(11)
     .text('Standard Abuse Department Email Template', 50, doc.y);
  
  doc.moveTo(50, doc.y + 4).lineTo(545, doc.y + 4).strokeColor(colors.border).lineWidth(1).stroke();
  doc.moveDown(0.8);

  const provider = scan.remediationPlan?.hostingProvider || 'Global Hosting Provider';
  const abuseEmail = scan.remediationPlan?.abuseEmail || 'abuse@hosting-provider.net';
  const emailTemplate = scan.remediationPlan?.takedownTemplate || `Dear Abuse Team, \n\nWe have detected a live phishing site hosted on your network at ${scan.url}. Please disable it immediately.`;

  doc.rect(50, doc.y, 495, 230).fill(colors.bgLight);
  const emailY = doc.y + 10;
  
  doc.fillColor(colors.textDark).font('Helvetica-Bold').fontSize(9).text(`TO: ${abuseEmail}`, 60, emailY);
  doc.text(`SUBJECT: URGENT BRAND ABUSE SUSPENSION REQUEST - [${scan.domainMetadata?.hostname}]`, 60, emailY + 15);
  
  doc.moveTo(60, emailY + 30).lineTo(535, emailY + 30).strokeColor(colors.border).lineWidth(0.8).stroke();
  
  doc.fillColor(colors.textDark)
     .font('Courier')
     .fontSize(8)
     .text(emailTemplate, 60, emailY + 40, { width: 475, height: 180, lineGap: 3 });

  // --- FOOTER ON ALL PAGES ---
  // End Document
  doc.end();
};
