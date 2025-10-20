import mongoose from 'mongoose';

const medicalFileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  originalName: {
    type: String,
    required: true
  },
  fileType: {
    type: String,
    required: true,
    enum: ['pdf', 'image', 'document']
  },
  fileUrl: {
    type: String,
    required: true
  },
  cloudinaryPublicId: {
    type: String,
    required: true
  },
  reportType: {
    type: String,
    required: true,
    enum: ['blood_test', 'urine_test', 'xray', 'ultrasound', 'ecg', 'prescription', 'other']
  },
  testDate: {
    type: Date,
    required: true
  },
  labName: {
    type: String,
    default: ''
  },
  doctorName: {
    type: String,
    default: ''
  },
  notes: {
    type: String,
    default: ''
  },
  isAnalyzed: {
    type: Boolean,
    default: false
  },
  aiInsight: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AiInsight',
    default: null
  }
}, {
  timestamps: true
});

export default mongoose.model('MedicalFile', medicalFileSchema);

