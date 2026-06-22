import express from 'express';
import { 
  downloadPDFReport, 
  createIncidentTicket, 
  getAllIncidents, 
  getIncidentById, 
  updateIncident 
} from '../controllers/report.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Report downloads & incident escalation endpoints
router.get('/incidents', protect, getAllIncidents);
router.get('/incidents/:id', protect, getIncidentById);
router.put('/incidents/:id', protect, updateIncident);

router.get('/:scanId/pdf', protect, downloadPDFReport);
router.post('/:scanId/incident', protect, createIncidentTicket);

export default router;
