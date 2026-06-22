import ScanHistory from '../models/ScanHistory.js';
import Incident from '../models/Incident.js';
import { generatePDFReport } from '../services/report.service.js';

/**
 * Download PDF Incident Report for a specific scan
 * @route GET /api/report/:scanId/pdf
 */
export const downloadPDFReport = async (req, res, next) => {
  try {
    const { scanId } = req.params;

    const scan = await ScanHistory.findById(scanId);
    if (!scan) {
      return res.status(404).json({
        success: false,
        message: 'Scan history record not found'
      });
    }

    // Set headers to download PDF attachment
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=PhishGuard_Report_${scan.domainMetadata?.hostname || 'Scan'}.pdf`);

    // Stream/generate the PDF directly into the response object
    generatePDFReport(scan, res);

  } catch (error) {
    next(error);
  }
};

/**
 * Escalate a Scan History entry into a Security Incident
 * @route POST /api/report/:scanId/incident
 */
export const createIncidentTicket = async (req, res, next) => {
  try {
    const { scanId } = req.params;
    const { severity } = req.body;

    const scan = await ScanHistory.findById(scanId);
    if (!scan) {
      return res.status(404).json({
        success: false,
        message: 'Scan history record not found'
      });
    }

    // Check if incident already escalated
    const existingIncident = await Incident.findOne({ scanId });
    if (existingIncident) {
      return res.status(400).json({
        success: false,
        message: 'This scan has already been escalated to an incident ticket.',
        incident: existingIncident
      });
    }

    // Create new incident escalation
    const incident = await Incident.create({
      scanId: scan._id,
      url: scan.url,
      severity: severity || (scan.riskScore >= 75 ? 'high' : 'medium'),
      status: 'open',
      takedownTemplate: scan.remediationPlan?.takedownTemplate || '',
      targetBrand: scan.visionAnalysis?.targetBrand || 'Unknown Brand',
      assignedTo: req.user?._id || null,
      notes: [{
        user: req.user?._id,
        userName: req.user?.name || 'System Analyst',
        comment: `Security incident ticket initialized via automated escalation from Scan history. Verdict resolved: ${scan.verdict}.`
      }]
    });

    // Update takedown status in scan history to pending
    scan.remediationPlan.takedownStatus = 'pending';
    await scan.save();

    res.status(201).json({
      success: true,
      message: 'Scan escalated successfully to active incident ticket.',
      incident
    });

  } catch (error) {
    next(error);
  }
};

/**
 * Get all active incident tickets
 * @route GET /api/report/incidents
 */
export const getAllIncidents = async (req, res, next) => {
  try {
    const incidents = await Incident.find()
      .populate('scanId')
      .populate('assignedTo', 'name email role')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: incidents.length,
      incidents
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get details of a single incident ticket
 * @route GET /api/report/incidents/:id
 */
export const getIncidentById = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('scanId')
      .populate('assignedTo', 'name email role');

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident ticket not found'
      });
    }

    res.status(200).json({
      success: true,
      incident
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update incident ticket details (status, priority, add comments)
 * @route PUT /api/report/incidents/:id
 */
export const updateIncident = async (req, res, next) => {
  try {
    const { status, severity, comment } = req.body;
    const incident = await Incident.findById(req.params.id);

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident ticket not found'
      });
    }

    if (status) incident.status = status;
    if (severity) incident.severity = severity;
    
    // If status is updated to takedown_sent, modify the associated scan remediation status
    if (status === 'takedown_sent') {
      const scan = await ScanHistory.findById(incident.scanId);
      if (scan) {
        scan.remediationPlan.takedownStatus = 'sent';
        await scan.save();
      }
    }

    // Append comments/notes if present
    if (comment && comment.trim() !== '') {
      incident.notes.push({
        user: req.user._id,
        userName: req.user.name,
        comment
      });
    }

    const updatedIncident = await incident.save();

    res.status(200).json({
      success: true,
      message: 'Incident ticket updated successfully.',
      incident: updatedIncident
    });
  } catch (error) {
    next(error);
  }
};
