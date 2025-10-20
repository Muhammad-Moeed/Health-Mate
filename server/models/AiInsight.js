import mongoose from 'mongoose';

const aiInsightSchema = new mongoose.Schema({
  medicalFileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MedicalFile',
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  summary: {
    english: {
      type: String,
      required: true
    },
    urdu: {
      type: String,
      required: true
    }
  },
  abnormalValues: [{
    parameter: String,
    value: String,
    normalRange: String,
    status: {
      type: String,
      enum: ['high', 'low', 'normal']
    },
    explanation: {
      english: String,
      urdu: String
    }
  }],
  doctorQuestions: [{
    question: {
      english: String,
      urdu: String
    },
    priority: {
      type: String,
      enum: ['high', 'medium', 'low']
    }
  }],
  dietaryRecommendations: {
    avoid: [{
      item: {
        english: String,
        urdu: String
      },
      reason: {
        english: String,
        urdu: String
      }
    }],
    recommended: [{
      item: {
        english: String,
        urdu: String
      },
      reason: {
        english: String,
        urdu: String
      }
    }]
  },
  homeRemedies: [{
    remedy: {
      english: String,
      urdu: String
    },
    instructions: {
      english: String,
      urdu: String
    }
  }],
  overallHealthStatus: {
    type: String,
    enum: ['excellent', 'good', 'fair', 'poor', 'critical']
  },
  confidence: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  disclaimer: {
    english: {
      type: String,
      default: "This AI analysis is for educational purposes only. Always consult your doctor before making any medical decisions."
    },
    urdu: {
      type: String,
      default: "Yeh AI analysis sirf educational purposes ke liye hai. Koi bhi medical decision lene se pehle apne doctor se zaroor consult karein."
    }
  }
}, {
  timestamps: true
});

export default mongoose.model('AiInsight', aiInsightSchema);

