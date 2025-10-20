import express from 'express';
import {
  signup,
  signin,
  verifyEmail,
  createAdminUser,
  getUserProfile,
  updateUserProfile,
} from '../controllers/authController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';
// avatar upload route removed; no multer needed here

const router = express.Router();

router.post('/signup', signup);
router.get('/verify-email', verifyEmail);
router.post('/signin', signin);

// Create admin user (for testing - remove in production)
router.post('/create-admin', createAdminUser);

// Get current user info
router.get('/me', protect, (req, res) => {
  res.json({ 
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});

// Profile routes
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

// Avatar upload endpoint removed per request

// Protected routes
router.get('/dashboard', protect, (req, res) => {
  res.json({ message: 'User dashboard', user: req.user });
});

router.get('/admin', protect, adminOnly, (req, res) => {
  res.json({ message: 'Admin dashboard' });
});

export default router;
