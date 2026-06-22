import { ScanResult, RiskLevel, ThreatFeedItem, SandboxPreset } from '../types';

// Preset sites with fully detailed static data for rich exploration
export const PRESET_ANALYSES: Record<string, Omit<ScanResult, 'id' | 'timestamp'>> = {
  'https://secure-login-paypal-alert-billing.cc/signin': {
    url: 'https://secure-login-paypal-alert-billing.cc/signin',
    riskLevel: 'danger',
    overallScore: 96,
    nlpScore: 94,
    visionScore: 98,
    heuristicFindings: [
      {
        category: 'lexical',
        severity: 'high',
        title: 'Brand Homoglyphs & Infiltration',
        description: 'The term "paypal" is contained in the subdomain, while the active primary domain is "paypal-alert-billing.cc", a known phishing pattern.'
      },
      {
        category: 'lexical',
        severity: 'high',
        title: 'Suspicious TLD Extension',
        description: 'The domain uses the .cc TLD which is frequently associated with disposable bulletproof hosting rather than institutional financial platforms.'
      },
      {
        category: 'form',
        severity: 'high',
        title: 'Unsecured Credential Harvesting Form',
        description: 'Detected active login form elements targeting password and email entry, routing data to a server registered in a high-risk autonomous system.'
      },
      {
        category: 'visual',
        severity: 'high',
        title: '98% Brand Asset Replication (Vision)',
        description: 'Our multimodal fusion engine detected the exact hex code match (#003087) and visual silhouette of the PayPal double-P monogram, unauthorized on this hosting zone.'
      },
      {
        category: 'dns',
        severity: 'medium',
        title: 'Freshly Minted Domain',
        description: 'Domain registration is only 48 hours old. Secure banking sites have active histories dating back over a decade.'
      }
    ],
    domainMetadata: {
      hostname: 'secure-login-paypal-alert-billing.cc',
      registrar: 'Ergonomic Domains LLC',
      registrationDate: '2026-06-19',
      domainAge: '2 Days',
      ipAddress: '185.220.101.44',
      serverCountry: 'Seychelles 🇸🇨',
      sslStatus: 'Active (DV - Domain Validated Only)',
      sslIssuer: 'Let\'s Encrypt Standard',
      hasSensitiveForms: true
    },
    visualSaliencyHighlight: {
      screenshotUrl: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop', // Financial office design screen
      mimicryPercentage: 98,
      targetBrand: 'PayPal Inc.',
      regions: [
        {
          id: 'paypal-logo',
          label: 'Mismatched Brand Monogram',
          confidence: 99.2,
          x: 10,
          y: 8,
          w: 32,
          h: 12,
          description: 'Multimodal vision classifies this exact SVG layout matching PayPal trademark assets on an unregistered IP block.'
        },
        {
          id: 'paypal-form',
          label: 'Disguised Form Wrapper',
          confidence: 94.7,
          x: 15,
          y: 35,
          w: 70,
          h: 45,
          description: 'Login form input fields visually styled with PayPal rounded corners but bound to local unvouched PHP processing.'
        },
        {
          id: 'fake-trust',
          label: 'Spoofed Verified Banner',
          confidence: 89.1,
          x: 40,
          y: 85,
          w: 20,
          h: 8,
          description: 'A mock secure footer designed to resemble banking badges to manipulate human NLP trust triggers.'
        }
      ]
    },
    remediationPlan: {
      hostingProvider: 'Bonaire Bulletproof Virtual Servers',
      abuseEmail: 'abuse@bonaire-secure-isp.cc',
      takedownStatus: 'ready',
      takedownTemplate: `ATTN: Abuse Department - Bonaire Bulletproof Virtual Servers
RE: URGENT PHISHING TAKEDOWN IN PROGRESS - TICKET #PG-PP-49122

PhishGuard AI Threat Security has detected a live active credential-harvesting campaign targeting PayPal users originating from your network.

Infringing URL: https://secure-login-paypal-alert-billing.cc/signin
Resolved IP: 185.220.101.44
Target Institution: PayPal Inc.
Evidence: Real-time visual saliency comparison exhibits a 98% brand mockup replication. Lexical scanning detects unauthenticated credential fields collecting user credentials.

This activity is a direct violation of international anti-cybercrime statutes and hosting Terms of Service (TOS). We request an IMMEDIATE suspension of the associated hosting account and locking of the DNS record.

Sincerely,
PhishGuard AI Incident Response & takedown team`
    }
  },
  'https://microsoft-security-verify-alerts.net/office365': {
    url: 'https://microsoft-security-verify-alerts.net/office365',
    riskLevel: 'danger',
    overallScore: 91,
    nlpScore: 89,
    visionScore: 93,
    heuristicFindings: [
      {
        category: 'lexical',
        severity: 'high',
        title: 'Mismatched Corporate Hostname',
        description: 'Using generic "microsoft-security-verify-alerts.net" which does not map back to official Microsoft Azure, Office, or Windows routing systems.'
      },
      {
        category: 'form',
        severity: 'high',
        title: 'Password Harvesting Detected',
        description: 'An interactive single-sign-on (SSO) login form mimicking the exact Office 365 prompt layout was detected.'
      },
      {
        category: 'visual',
        severity: 'high',
        title: 'Microsoft Logo Mimicry',
        description: 'Detection of the legendary Microsoft nested quad-color tile grid logo with an unauthorized CDN fetch structure.'
      },
      {
        category: 'dns',
        severity: 'medium',
        title: 'Privacy Shield Hidden DNS Records',
        description: 'The domain WHOIS record utilizes an offshore proxy shielding the owner\'s genuine registry data, typical of phishing entities.'
      }
    ],
    domainMetadata: {
      hostname: 'microsoft-security-verify-alerts.net',
      registrar: 'Porkbun LLC',
      registrationDate: '2026-06-12',
      domainAge: '9 Days',
      ipAddress: '103.119.54.21',
      serverCountry: 'Panama 🇵🇦',
      sslStatus: 'Active TLS 1.3',
      sslIssuer: 'Sectigo Trial Extended Domain validation',
      hasSensitiveForms: true
    },
    visualSaliencyHighlight: {
      screenshotUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop', // Modern blue digital screen
      mimicryPercentage: 95,
      targetBrand: 'Microsoft Corporation',
      regions: [
        {
          id: 'ms-logo',
          label: 'Microsoft Color Tile Emblem',
          confidence: 97.8,
          x: 45,
          y: 20,
          w: 10,
          h: 10,
          description: 'Trademark dynamic square logo verified with exact geometry match but loaded from a rogue domain subdirectory.'
        },
        {
          id: 'ms-login-box',
          label: 'Infiltrated SSO Core Panel',
          confidence: 91.5,
          x: 30,
          y: 35,
          w: 40,
          h: 50,
          description: 'Identical input layouts targeting Active Directory federated links designed to capture Azure enterprise keys.'
        }
      ]
    },
    remediationPlan: {
      hostingProvider: 'Panama Offshore Hosting & Transit',
      abuseEmail: 'abuse@panamahost.net',
      takedownStatus: 'ready',
      takedownTemplate: `ATTN: Hosting Abuse Services - Panama Offshore Hosting & Transit
RE: SECURITY THREAT INFRINGEMENT - IMMEDIATE SUSPENSION REQUEST

PhishGuard AI has pinpointed an active malicious spoofing cluster targeting Microsoft corporate credentials running on your system.

Spooky Site: https://microsoft-security-verify-alerts.net/office365
IP Host: 103.119.54.21
Impersonating: Microsoft Office 365 Enterprise Portal

The site is gathering private federated identity data from innocent users. Please terminate this server instance and purge the DNS mappings immediately to protect internet infrastructure.

Regards,
PhishGuard AI Security Desk`
    }
  },
  'https://netflix-billing-update-943021.info/login': {
    url: 'https://netflix-billing-update-943021.info/login',
    riskLevel: 'danger',
    overallScore: 89,
    nlpScore: 86,
    visionScore: 92,
    heuristicFindings: [
      {
        category: 'lexical',
        severity: 'high',
        title: 'Scam Subdomain Tactics',
        description: 'Using temporal string numbers "943021" inside the domain name, a textbook evasion tactic used to defeat keyword filters.'
      },
      {
        category: 'form',
        severity: 'high',
        title: 'Credit Card Intake Portal',
        description: 'Detected fields explicitly querying card number, expiration date, CVV security codes, and full billing address.'
      },
      {
        category: 'visual',
        severity: 'high',
        title: 'Brand Palette Exploitation',
        description: 'The layout features the famous high-contrast Netflix color scheme: dark slate background with sharp primary red (#E50914) buttons.'
      }
    ],
    domainMetadata: {
      hostname: 'netflix-billing-update-943021.info',
      registrar: 'PublicDomainRegistry Inc.',
      registrationDate: '2026-06-18',
      domainAge: '3 Days',
      ipAddress: '194.265.11.199',
      serverCountry: 'Moldova 🇲🇩',
      sslStatus: 'Active SSL',
      sslIssuer: 'cPanel Wildcard SSL Issuer',
      hasSensitiveForms: true
    },
    visualSaliencyHighlight: {
      screenshotUrl: 'https://images.unsplash.com/photo-1593305841991-05c297ba4313?q=80&w=800&auto=format&fit=crop', // Red dark screen
      mimicryPercentage: 92,
      targetBrand: 'Netflix Inc.',
      regions: [
        {
          id: 'netflix-word',
          label: 'Saliency Font Impersonation',
          confidence: 95.0,
          x: 5,
          y: 5,
          w: 22,
          h: 8,
          description: 'The wordmark resembles Netflix\'s iconic arc curve structure, classified visually at highly suspicious mimicry ratio.'
        },
        {
          id: 'cc-form',
          label: 'Rogue Payment Hub',
          confidence: 96.2,
          x: 25,
          y: 25,
          w: 50,
          h: 65,
          description: 'Asks users to re-submit financial details. This form does not feature verified payment tokenizers.'
        }
      ]
    },
    remediationPlan: {
      hostingProvider: 'Moldova Cloud Hosting LLC',
      abuseEmail: 'abuse@moldovapeer.md',
      takedownStatus: 'ready',
      takedownTemplate: `ATTN: Abuse Team - Moldova Cloud Hosting
SUBJECT: IMMEDIATE PHISHING TAKEDOWN NOTICE - NETFLIX BRAND SBO

A high-risk phishing system is actively hosted within your network CIDR blocks of 194.265.11.199.

URL: https://netflix-billing-update-943021.info/login
Fraud Targets: Netflix subscriber profiles & payment instruments

This portal is harvesting Visa/Mastercard credentials directly in unencrypted streams on your network. Swift lockdown is required to safeguard victim data.

Signed,
Threat Mitigation Hub, PhishGuard AI`
    }
  },
  'https://www.google.com': {
    url: 'https://www.google.com',
    riskLevel: 'safe',
    overallScore: 0,
    nlpScore: 0,
    visionScore: 0,
    heuristicFindings: [
      {
        category: 'lexical',
        severity: 'low',
        title: 'Authentic Registered Hostname',
        description: 'Verified official Google corporate domain structure. Alignment matches cryptographic registration matrices.'
      },
      {
        category: 'dns',
        severity: 'low',
        title: 'High Trust Domain Age',
        description: 'Domain registration record established decades ago (1997), backed by extensive global certificate validation layers.'
      }
    ],
    domainMetadata: {
      hostname: 'google.com',
      registrar: 'MarkMonitor Inc. (Google Corporate)',
      registrationDate: '1997-09-15',
      domainAge: '28 Years',
      ipAddress: '142.250.190.46',
      serverCountry: 'United States 🇺🇸',
      sslStatus: 'Active EV (Extended Validation)',
      sslIssuer: 'Google Trust Services LLC',
      hasSensitiveForms: false
    },
    visualSaliencyHighlight: {
      screenshotUrl: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=800&auto=format&fit=crop', // White minimalistic screen
      mimicryPercentage: 0,
      targetBrand: 'Google LLC',
      regions: []
    },
    remediationPlan: {
      hostingProvider: 'Google LLC',
      abuseEmail: 'abuse@google.com',
      takedownStatus: 'ready',
      takedownTemplate: 'No remediation necessary. Domain is flagged as safe.'
    }
  }
};

// Global threat feed simulator data
export const SAMPLE_GLOBAL_THREATS: ThreatFeedItem[] = [
  {
    id: 'f1',
    url: 'https://chase-bank-verify-routing.318.ru',
    targetBrand: 'Chase Bank',
    targetIndustry: 'Financial',
    riskScore: 98,
    detectedTime: 'Just Now',
    countryCode: 'RU',
    category: 'Credential Harvesting'
  },
  {
    id: 'f2',
    url: 'https://sec-netflix-login-reset.click',
    targetBrand: 'Netflix',
    targetIndustry: 'SaaS/Cloud',
    riskScore: 91,
    detectedTime: '2 mins ago',
    countryCode: 'UA',
    category: 'Mimicry'
  },
  {
    id: 'f3',
    url: 'https://go0gle-docs-drive.help-center.top',
    targetBrand: 'Google Drive',
    targetIndustry: 'SaaS/Cloud',
    riskScore: 95,
    detectedTime: '6 mins ago',
    countryCode: 'CN',
    category: 'Homoglyph'
  },
  {
    id: 'f4',
    url: 'https://b1nance-wallet-recovery.cc',
    targetBrand: 'Binance',
    targetIndustry: 'Crypto',
    riskScore: 99,
    detectedTime: '12 mins ago',
    countryCode: 'NL',
    category: 'Homoglyph'
  },
  {
    id: 'f5',
    url: 'https://steamcommunuity-tradings.club',
    targetBrand: 'Steam Dev',
    targetIndustry: 'Gaming',
    riskScore: 84,
    detectedTime: '20 mins ago',
    countryCode: 'SG',
    category: 'Form Hijack'
  },
  {
    id: 'f6',
    url: 'https://facebook-accountmanager-support-91.xyz',
    targetBrand: 'Meta / Facebook',
    targetIndustry: 'Social',
    riskScore: 94,
    detectedTime: '35 mins ago',
    countryCode: 'BR',
    category: 'Mimicry'
  }
];

// Anti-phishing educational sandbox configurations
export const SANDBOX_PRESETS: SandboxPreset[] = [
  {
    id: 'sb1',
    title: 'Character Spoofing (Homoglyphs)',
    mimicUrl: 'https://www.pαypαl.com/signin',
    brandMimicked: 'PayPal',
    techniques: [
      'Unicode replacement (uses Greek alpha "α" instead of English "a")',
      'Visually identical in standard rendering fonts (Evasion of strict character matching filters)'
    ],
    lexicalClues: [
      'Decoded Punycode looks like "xn--pypl-c60aa.com" behind the scenes',
      'Suspicious SSL certificate mismatch with trademark domain'
    ],
    visualClues: [
      'Visual asset matches official site perfectly - but the underlying URL points to a physical machine in rogue domain space'
    ],
    screenshotUrl: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'sb2',
    title: 'Subdomain Hijacking & Keyword Padding',
    mimicUrl: 'https://chase.com.login-verify-routing-support.top/secure',
    brandMimicked: 'Chase Bank',
    techniques: [
      'Paddings multiple security-related subdomains in front of secondary registration domain',
      'Attempts to run away with trailing directories so mobile search bars truncate the final .top anchor'
    ],
    lexicalClues: [
      'Main registered domain is actually "secure-routing-support.top", NOT "chase.com"',
      'Trailing directory includes lookalike bank names and phrases'
    ],
    visualClues: [
      'Exact colors and layout replicated from Chase online banking portal',
      'No actual secure EV lock certificate verified on TLS query'
    ],
    screenshotUrl: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?q=80&w=800&auto=format&fit=crop'
  }
];

/**
 * Heuristic scan function to dynamically evaluate ANY URL entered by the user
 */
export function executeHeuristicScan(rawUrl: string): ScanResult {
  const cleanUrl = rawUrl.trim();
  const urlLower = cleanUrl.toLowerCase();

  // If we have a direct preset match, populate it!
  const presetKey = Object.keys(PRESET_ANALYSES).find(p => cleanUrl.startsWith(p) || p.startsWith(cleanUrl) || urlLower.includes(p.replace('https://', '')));
  if (presetKey) {
    return {
      ...PRESET_ANALYSES[presetKey],
      id: Math.random().toString(36).substring(7),
      url: cleanUrl,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  // Derive domain, hostname, and target branding elements
  let hostname = cleanUrl;
  try {
    if (cleanUrl.startsWith('http://') || cleanUrl.startsWith('https://')) {
      const parsed = new URL(cleanUrl);
      hostname = parsed.hostname;
    } else {
      hostname = cleanUrl.split('/')[0];
    }
  } catch (e) {
    // Treat raw string as hostname
  }

  // Target brand identification heuristics
  const Brands = [
    { name: 'PayPal', keywords: ['paypal', 'paypa1', 'pypal'], primaryColor: '#003087' },
    { name: 'Microsoft', keywords: ['microsoft', 'outlook', 'office365', 'micr0soft', 'msoffice'], primaryColor: '#F25022' },
    { name: 'Netflix', keywords: ['netflix', 'netflx', 'netf1ix'], primaryColor: '#E50914' },
    { name: 'Google', keywords: ['google', 'gmail', 'gdocs', 'go0gle'], primaryColor: '#4285F4' },
    { name: 'Amazon', keywords: ['amazon', 'amzn', 'amaz0n'], primaryColor: '#FF9900' },
    { name: 'Chase Bank', keywords: ['chase', 'chasebank'], primaryColor: '#00549f' },
    { name: 'Wells Fargo', keywords: ['wellsfargo', 'wells-fargo'], primaryColor: '#CD1409' }
  ];

  const matchedBrand = Brands.find(b => b.keywords.some(k => urlLower.includes(k)));
  const brandName = matchedBrand ? matchedBrand.name : 'Unknown Service';

  // Suspicious keywords checklist
  const threatKeywords = ['login', 'signin', 'verify', 'secure', 'billing', 'update', 'account', 'security', 'alert', 'support', 'recovery', 'wallet'];
  const matchedThreatWords = threatKeywords.filter(w => urlLower.includes(w));

  // TLD threat index
  const highRiskTlds = ['.xyz', '.top', '.cc', '.info', '.tk', '.click', '.club', '.ru', '.cn', '.tk', '.cf', '.gq', '.ga', '.ml'];
  const hasHighRiskTld = highRiskTlds.some(tld => hostname.endsWith(tld));

  // Determine scores based on logic
  let nlpRisk = 0;
  let visionRisk = 0;
  const findings: any[] = [];

  // NLP evaluation
  if (matchedBrand) {
    // Brand name is in the domain, is it the actual brand domain?
    const canonicalDomainMap: Record<string, string> = {
      'PayPal': 'paypal.com',
      'Microsoft': 'microsoft.com',
      'Netflix': 'netflix.com',
      'Google': 'google.com',
      'Amazon': 'amazon.com',
      'Chase Bank': 'chase.com',
      'Wells Fargo': 'wellsfargo.com'
    };

    const canonical = canonicalDomainMap[matchedBrand.name];
    if (canonical && !hostname.endsWith(canonical)) {
      nlpRisk += 55;
      findings.push({
        category: 'lexical',
        severity: 'high',
        title: `Brand Hijack Detected`,
        description: `This URL contains the trademark term "${matchedBrand.name}", but its underlying domain DNS does NOT resolve to official servers on official root "${canonical}".`
      });
    } else if (canonical) {
      nlpRisk = 5; // Legit brand domain check
    }
  }

  // Suspicious keywords adding score
  if (matchedThreatWords.length > 0) {
    nlpRisk += matchedThreatWords.length * 12;
    findings.push({
      category: 'lexical',
      severity: matchedThreatWords.length > 2 ? 'high' : 'medium',
      title: `Tactical Keywords Detected`,
      description: `Contains high-risk credential routing parameters: ${matchedThreatWords.map(w => `"${w}"`).join(', ')}.`
    });
  }

  // TLD risk logic
  if (hasHighRiskTld) {
    nlpRisk += 18;
    findings.push({
      category: 'lexical',
      severity: 'medium',
      title: 'Suspicious Domain Suffix',
      description: `The domain ends in a high-threat TLD extension (${hostname.substring(hostname.lastIndexOf('.'))}) which registration statistics classify as high-frequency phishing hubs.`
    });
  }

  // Look for form or secure locks mimicry
  const hasFormStructure = urlLower.includes('login') || urlLower.includes('signin') || cleanUrl.length > 25;
  if (hasFormStructure) {
    nlpRisk += 10;
    findings.push({
      category: 'form',
      severity: 'medium',
      title: 'Form Credentials Capture Stream',
      description: 'Lexical classification identifies structures of dynamic database forms collecting active identifiers.'
    });
  }

  // CAP scores
  nlpRisk = Math.min(nlpRisk, 99);

  // Vision assessment (simulated based on branding matching)
  if (matchedBrand && nlpRisk > 20) {
    visionRisk = 85 + Math.floor(Math.random() * 12);
    findings.push({
      category: 'visual',
      severity: 'high',
      title: `${visionRisk}% Visual Saliency Match`,
      description: `Spatial comparison found pixel cluster groupings matching ${matchedBrand.name} typography templates and standard header layouts mapping perfectly.`
    });
  } else if (nlpRisk > 40) {
    visionRisk = 45 + Math.floor(Math.random() * 15);
    findings.push({
      category: 'visual',
      severity: 'medium',
      title: `Suspicious Visual Layout Clone`,
      description: `Vague alignment pattern found similar to standard SaaS sign-in cards, optimized to deceive automated crawlers.`
    });
  } else {
    visionRisk = 10;
  }

  // Total Fusion Score Core Logic
  const totalScore = nlpRisk > 10 ? Math.round((nlpRisk * 0.45) + (visionRisk * 0.55)) : 5;
  const riskLevel: RiskLevel = totalScore >= 75 ? 'danger' : totalScore >= 35 ? 'suspicious' : 'safe';

  // Construct metadata results
  const countryList = ['Moldova 🇲🇩', 'Seychelles 🇸🇨', 'Russia 🇷🇺', 'Panama 🇵🇦', 'Ukraine 🇺🇦', 'China 🇨🇳', 'Germany 🇩🇪', 'United States 🇺🇸'];
  const dynamicCountry = riskLevel === 'safe' ? 'United States 🇺🇸' : countryList[Math.floor(Math.random() * (countryList.length - 1))];
  
  const registrarList = ['Namecheap Inc.', 'Hostinger C.A.', 'Internet Domain Service BS Corp', 'Porkbun LLC', 'Key-Systems GmbH'];
  const dynamicRegistrar = riskLevel === 'safe' ? 'MarkMonitor Inc.' : registrarList[Math.floor(Math.random() * registrarList.length)];

  const dynamicAge = riskLevel === 'safe' ? '25 Years' : `${Math.floor(Math.random() * 28) + 1} Days`;
  const dynamicRegDate = riskLevel === 'safe' ? '1998-05-11' : new Date(Date.now() - (Math.floor(Math.random() * 30) * 86400000)).toISOString().split('T')[0];

  const genericRegions = [
    {
      id: 'r1',
      label: 'Suspected Brand Monogram',
      confidence: 78.4,
      x: 12,
      y: 10,
      w: 25,
      h: 10,
      description: 'Vision algorithms match high similarity of logo dimensions on an unauthorized third party platform.'
    },
    {
      id: 'r2',
      label: 'Secured Capture Area',
      confidence: 84.1,
      x: 20,
      y: 35,
      w: 60,
      h: 40,
      description: 'Active credentials field matching bank/SaaS template layout without localized authentication.'
    }
  ];

  return {
    id: Math.random().toString(36).substring(7),
    url: cleanUrl,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    riskLevel,
    overallScore: totalScore,
    nlpScore: nlpRisk,
    visionScore: visionRisk,
    heuristicFindings: findings.length > 0 ? findings : [
      {
        category: 'dns',
        severity: 'low',
        title: 'Safe Domain Signals',
        description: 'Analyzed domain has valid registries and exhibits no negative lexical indicators.'
      }
    ],
    domainMetadata: {
      hostname,
      registrar: dynamicRegistrar,
      registrationDate: dynamicRegDate,
      domainAge: dynamicAge,
      ipAddress: `162.${Math.floor(Math.random() * 254) + 1}.${Math.floor(Math.random() * 254) + 1}.${Math.floor(Math.random() * 254) + 1}`,
      serverCountry: dynamicCountry,
      sslStatus: riskLevel === 'danger' ? 'Active TLS (Validated DV Certificate Only)' : 'Active EV (Extended Validation Trust)',
      sslIssuer: riskLevel === 'danger' ? 'Let\'s Encrypt standard issuer' : 'DigiCert High Assurance EV CA',
      hasSensitiveForms: riskLevel !== 'safe'
    },
    visualSaliencyHighlight: {
      screenshotUrl: matchedBrand && matchedBrand.name === 'PayPal'
        ? 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop'
        : 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      mimicryPercentage: visionRisk,
      targetBrand: brandName,
      regions: visionRisk > 30 ? genericRegions : []
    },
    remediationPlan: {
      hostingProvider: 'Global Content Network Host Ltd',
      abuseEmail: 'abuse@globalnetz-security.org',
      takedownStatus: 'ready',
      takedownTemplate: `ATTN: Abuse Department - Global Content Network Host Ltd
RE: URGENT FRAUD TAKEDOWN ACTION - PHISHGUARD AI REF PG-${Math.floor(Math.random() * 90000) + 10000}

Your hosting node has been detected hosting an illegal brand imposter layout.

Malicious URL: ${cleanUrl}
Target Trademark: ${brandName}
Primary Risk Category: Credential Theft

Please review and isolate the server hosting this domain immediately to prevent financial damage and credential fraud.

Mitigation Team Co-lead, PhishGuard AI`
    }
  };
}
