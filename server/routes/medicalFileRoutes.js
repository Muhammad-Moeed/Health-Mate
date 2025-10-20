import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  uploadMedicalFile,
  getUserMedicalFiles,
  getMedicalFile,
  deleteMedicalFile,
  reanalyzeFile
} from '../controllers/medicalFileController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images, PDFs, and documents are allowed'));
    }
  }
});

// medicalFileRoutes.js mein - yeh temporary code try karein
// Use the controller to handle uploads so files are uploaded to Cloudinary and saved to DB
router.post('/upload', upload.single('file'), uploadMedicalFile);

// Get all medical files for user (temporarily without auth for testing)
router.get('/', getUserMedicalFiles);

// All other routes are protected
router.use(protect);

// Get single medical file
router.get('/:fileId', getMedicalFile);

// Delete medical file
router.delete('/:fileId', deleteMedicalFile);

// Re-analyze file with AI
router.post('/:fileId/reanalyze', reanalyzeFile);

export default router;