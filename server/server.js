import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

// ✅ __dirname setup pehle
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load .env (must be before anything else)
dotenv.config({ path: path.join(__dirname, '.env') });

// Quick masked check for important env vars
console.log('--- Server env check ---');
console.log('EMAIL:', process.env.EMAIL ? '***SET***' : '***NOT SET***');
console.log('EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? '***SET***' : '***NOT SET***');
console.log('JWT_SECRET:', process.env.JWT_SECRET ? '***SET***' : '***NOT SET***');
console.log('MONGO_URI:', process.env.MONGO_URI ? '***SET***' : '***NOT SET***');
console.log('CLOUDINARY_CLOUD_NAME:', process.env.CLOUDINARY_CLOUD_NAME ? '***SET***' : '***NOT SET***');
console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY ? '***SET***' : '***NOT SET***');
console.log('CLOUDINARY_API_SECRET:', process.env.CLOUDINARY_API_SECRET ? '***SET***' : '***NOT SET***');
console.log('--- end env check ---');


// Import configurations
import connectDB from './config/db.js';

// Import routes
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import medicalFileRoutes from './routes/medicalFileRoutes.js';
import vitalsRoutes from './routes/vitalsRoutes.js';

// Import middleware
import { protect } from './middlewares/authMiddleware.js';
import { errorHandler, notFound } from './middlewares/errorMiddleware.js';

// Connect to DB
connectDB();

// Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Public routes
app.use('/api/auth', authRoutes);

// Protected routes
app.use('/api/users', protect, userRoutes);

// Medical files routes (protect later)
app.use('/api/medical-files', medicalFileRoutes);
app.use('/api/vitals', vitalsRoutes);

// Error handlers
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
