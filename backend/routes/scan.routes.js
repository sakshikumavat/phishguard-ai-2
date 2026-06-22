import express from 'express';
import { scanUrl, scanImage } from '../controllers/scan.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import upload from '../middleware/upload.middleware.js';
import { validateScanUrlInput } from '../middleware/validation.middleware.js';

const router = express.Router();

// Scanner APIs
router.post('/url', protect, validateScanUrlInput, scanUrl);
router.post('/image', protect, upload.single('image'), scanImage);

export default router;
