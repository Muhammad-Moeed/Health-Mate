import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: { 
    type: String, 
    unique: true,
    required: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: { 
    type: String, 
    default: 'user',
    enum: ['user', 'admin', 'organizer']
  },
  isVerified: { 
    type: Boolean, 
    default: false 
  },
  verificationToken: {
    type: String,
    default: null
  },
  // profile removed (avatar not used)
}, {
  timestamps: true
});

export default mongoose.model('User', userSchema);
