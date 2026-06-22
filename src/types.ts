export type RiskLevel = 'safe' | 'suspicious' | 'danger';

export interface ScanResult {
  id: string;
  url: string;
  timestamp: string;
  riskLevel: RiskLevel;
  overallScore: number; // 0 - 100% danger score
  nlpScore: number; // 0 - 100% nlp risk
  visionScore: number; // 0 - 100% vision mimicry risk
  heuristicFindings: {
    category: 'lexical' | 'dns' | 'visual' | 'form';
    severity: 'low' | 'medium' | 'high';
    title: string;
    description: string;
  }[];
  domainMetadata: {
    hostname: string;
    registrar: string;
    registrationDate: string;
    domainAge: string;
    ipAddress: string;
    serverCountry: string;
    sslStatus: string;
    sslIssuer: string;
    hasSensitiveForms: boolean;
  };
  visualSaliencyHighlight: {
    screenshotUrl: string; // Dynamic simulated image of requested brand mimicry
    mimicryPercentage: number;
    targetBrand: string;
    regions: {
      id: string;
      label: string;
      confidence: number;
      x: number; // percentage from left
      y: number; // percentage from top
      w: number; // percentage width
      h: number; // percentage height
      description: string;
    }[];
  };
  remediationPlan: {
    hostingProvider: string;
    abuseEmail: string;
    takedownStatus: 'ready' | 'sent' | 'pending';
    takedownTemplate: string;
  };
}

export type ScanningPhase = 'lexical' | 'dns' | 'vision' | 'fusion';

export interface ScanningStage {
  id: ScanningPhase;
  title: string;
  status: 'idle' | 'scanning' | 'complete' | 'failed';
  feedback: string;
  progress: number;
}

export interface ThreatFeedItem {
  id: string;
  url: string;
  targetBrand: string;
  targetIndustry: 'Financial' | 'SaaS/Cloud' | 'Social' | 'E-commerce' | 'Gaming' | 'Crypto';
  riskScore: number;
  detectedTime: string;
  countryCode: string;
  category: 'Homoglyph' | 'Mimicry' | 'Form Hijack' | 'Credential Harvesting';
}

export interface SandboxPreset {
  id: string;
  title: string;
  mimicUrl: string;
  brandMimicked: string;
  techniques: string[];
  visualClues: string[];
  lexicalClues: string[];
  screenshotUrl: string;
}
