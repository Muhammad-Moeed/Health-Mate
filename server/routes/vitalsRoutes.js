import express from 'express';
import {
  addVitals,
  getUserVitals,
  getVitals,
  updateVitals,
  deleteVitals,
  getHealthTimeline,
  getVitalsStats
} from '../controllers/vitalsController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Add vitals entry (temporarily without auth for testing)
router.post('/', addVitals);

// Get all vitals for user (temporarily without auth for testing)
router.get('/', getUserVitals);

// Get health timeline (vitals + medical files) (temporarily without auth for testing)
router.get('/timeline/health', getHealthTimeline);

// All other routes are protected
router.use(protect);

// Get single vitals entry
router.get('/:vitalsId', getVitals);

// Update vitals entry
router.put('/:vitalsId', updateVitals);

// Delete vitals entry
router.delete('/:vitalsId', deleteVitals);

// Get vitals statistics
router.get('/stats/overview', getVitalsStats);

export default router;
