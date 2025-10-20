import MedicalFile from '../models/MedicalFile.js';
import AiInsight from '../models/AiInsight.js';
import geminiService from '../services/geminiService.js';
import FileParserService from '../services/fileParserService.js';
import cloudinary from '../config/cloudinary.js';
import fs from 'fs/promises';

// Upload medical file
export async function uploadMedicalFile(req, res) {
  try {
    const { reportType, testDate, labName, doctorName, notes } = req.body;
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth

    console.log('📋 Request body:', req.body);
    console.log('📋 Report type:', reportType);

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Validate required fields
    if (!reportType) {
      return res.status(400).json({ message: 'Report type is required' });
    }

    // Validate reportType enum
    const validReportTypes = ['blood_test', 'urine_test', 'xray', 'ultrasound', 'ecg', 'prescription', 'other'];
    if (!validReportTypes.includes(reportType)) {
      return res.status(400).json({ 
        message: 'Invalid report type', 
        validTypes: validReportTypes 
      });
    }

    // Use local storage for now (Cloudinary config issue)
    let fileUrl, fileName, cloudinaryPublicId;
    
    console.log('📁 File uploaded locally:', req.file.filename);
    fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    fileName = req.file.filename;
    cloudinaryPublicId = req.file.filename;

    // Create medical file record
    const medicalFileData = {
      userId,
      fileName: fileName,
      originalName: req.file.originalname,
      fileType: req.file.mimetype.includes('pdf') ? 'pdf' : 'image',
      fileUrl: fileUrl,
      cloudinaryPublicId: cloudinaryPublicId,
      reportType,
      testDate: new Date(testDate),
      labName: labName || '',
      doctorName: doctorName || '',
      notes: notes || ''
    };

    console.log('📋 Medical file data:', medicalFileData);

    const medicalFile = new MedicalFile(medicalFileData);

    await medicalFile.save();
    console.log('✅ Medical file saved to database:', medicalFile._id);

    // Start AI analysis in background
    analyzeFileWithAI(medicalFile._id);

    console.log('✅ Sending success response');
    res.status(201).json({
      success: true,
      message: 'File uploaded successfully',
      file: {
        id: medicalFile._id,
        fileName: medicalFile.originalName,
        fileUrl: medicalFile.fileUrl,
        reportType: medicalFile.reportType,
        testDate: medicalFile.testDate,
        isAnalyzed: medicalFile.isAnalyzed
      }
    });
  } catch (error) {
    console.error('Upload error:', error);
    console.error('Error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack
    });
    
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Validation error', 
        error: error.message,
        details: error.errors 
      });
    }
    
    res.status(500).json({ 
      message: 'Error uploading file', 
      error: error.message 
    });
  }
}

// Analyze file with AI
async function analyzeFileWithAI(fileId) {
  try {
    const medicalFile = await MedicalFile.findById(fileId);
    if (!medicalFile) return;

    console.log('Starting AI analysis for file:', fileId);
    
    // Parse the file first
    let parsedText = null;
    try {
      // For now, skip file parsing as we don't have the local file path
      // In production, you would download the file from Cloudinary first
      console.log('Skipping file parsing for now - using URL-based analysis');
    } catch (parseError) {
      console.log('File parsing error:', parseError.message);
    }
    
    const analysis = await geminiService.analyzeMedicalReport(
      medicalFile.fileUrl,
      medicalFile.reportType,
      medicalFile.testDate,
      parsedText
    );

    if (analysis.success) {
      // Create AI insight
      const aiInsight = new AiInsight({
        medicalFileId: fileId,
        userId: medicalFile.userId,
        ...analysis.data
      });

      await aiInsight.save();

      // Update medical file
      medicalFile.isAnalyzed = true;
      medicalFile.aiInsight = aiInsight._id;
      await medicalFile.save();

      console.log('AI analysis completed for file:', fileId);
    } else {
      console.error('AI analysis failed for file:', fileId, analysis.error);
    }
  } catch (error) {
    console.error('AI analysis error:', error);
  }
}

// Get all medical files for user
export async function getUserMedicalFiles(req, res) {
  try {
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth
    const { page = 1, limit = 10, reportType } = req.query;

    const query = { userId };
    if (reportType) {
      query.reportType = reportType;
    }

    const files = await MedicalFile.find(query)
      .populate('aiInsight')
      .sort({ testDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await MedicalFile.countDocuments(query);

    res.status(200).json({
      files,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get files error:', error);
    res.status(500).json({ message: 'Error fetching files', error: error.message });
  }
}

// Get single medical file with AI insight
export async function getMedicalFile(req, res) {
  try {
    const { fileId } = req.params;
    const userId = req.user.id;

    const file = await MedicalFile.findOne({ _id: fileId, userId })
      .populate('aiInsight');

    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    res.status(200).json({ file });
  } catch (error) {
    console.error('Get file error:', error);
    res.status(500).json({ message: 'Error fetching file', error: error.message });
  }
}

// Delete medical file
export async function deleteMedicalFile(req, res) {
  try {
    const { fileId } = req.params;
    const userId = req.user.id;

    const file = await MedicalFile.findOne({ _id: fileId, userId });
    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(file.cloudinaryPublicId);

    // Delete AI insight if exists
    if (file.aiInsight) {
      await AiInsight.findByIdAndDelete(file.aiInsight);
    }

    // Delete file record
    await MedicalFile.findByIdAndDelete(fileId);

    res.status(200).json({ message: 'File deleted successfully' });
  } catch (error) {
    console.error('Delete file error:', error);
    res.status(500).json({ message: 'Error deleting file', error: error.message });
  }
}

// Re-analyze file with AI
export async function reanalyzeFile(req, res) {
  try {
    const { fileId } = req.params;
    const userId = req.user.id;

    const file = await MedicalFile.findOne({ _id: fileId, userId });
    if (!file) {
      return res.status(404).json({ message: 'File not found' });
    }

    // Delete existing AI insight
    if (file.aiInsight) {
      await AiInsight.findByIdAndDelete(file.aiInsight);
    }

    // Reset analysis status
    file.isAnalyzed = false;
    file.aiInsight = null;
    await file.save();

    // Start new analysis
    analyzeFileWithAI(fileId);

    res.status(200).json({ message: 'Re-analysis started' });
  } catch (error) {
    console.error('Re-analyze error:', error);
    res.status(500).json({ message: 'Error starting re-analysis', error: error.message });
  }
}
