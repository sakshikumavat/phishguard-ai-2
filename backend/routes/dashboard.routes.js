import express from 'express';
import { getStats } from '../controllers/dashboard.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

// Dashboard APIs
router.get('/stats', protect, getStats);

export default router;
