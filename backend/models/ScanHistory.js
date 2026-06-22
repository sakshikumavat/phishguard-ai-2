import mongoose from 'mongoose';

const findingSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ['lexical', 'dns', 'visual', 'form'],
    required: true
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
}, { _id: false });

const regionSchema = new mongoose.Schema({
  id: String,
  label: String,
  confidence: Number,
  x: Number,
  y: Number,
  w: Number,
  h: Number,
  description: String
}, { _id: false });

const scanHistorySchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
    trim: true
  },
  riskScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  verdict: {
    type: String,
    enum: ['SAFE', 'SUSPICIOUS', 'PHISHING'],
    required: true
  },
  confidence: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  indicators: [{
    type: String
  }],
  nlpAnalysis: {
    score: Number,
    findings: [findingSchema]
  },
  visionAnalysis: {
    score: Number,
    screenshotUrl: String,
    targetBrand: String,
    mimicryPercentage: Number,
    regions: [regionSchema]
  },
  threatIntel: {
    virusTotal: {
      positives: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      verdict: String,
      raw: mongoose.Schema.Types.Mixed
    },
    urlScan: {
      score: { type: Number, default: 0 },
      screenshotUrl: String,
      countries: [String],
      ipAddresses: [String],
      raw: mongoose.Schema.Types.Mixed
    },
    phishTank: {
      isPhishing: { type: Boolean, default: false },
      phishTankId: String,
      verified: { type: Boolean, default: false },
      raw: mongoose.Schema.Types.Mixed
    }
  },
  domainMetadata: {
    hostname: String,
    registrar: String,
    registrationDate: String,
    domainAge: String,
    ipAddress: String,
    serverCountry: String,
    sslStatus: String,
    sslIssuer: String,
    hasSensitiveForms: { type: Boolean, default: false }
  },
  remediationPlan: {
    hostingProvider: String,
    abuseEmail: String,
    takedownStatus: {
      type: String,
      enum: ['ready', 'sent', 'pending'],
      default: 'ready'
    },
    takedownTemplate: String
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const ScanHistory = mongoose.model('ScanHistory', scanHistorySchema);
export default ScanHistory;
