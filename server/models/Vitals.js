import mongoose from 'mongoose';

const vitalsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  bloodPressure: {
    systolic: {
      type: Number,
      min: 50,
      max: 300
    },
    diastolic: {
      type: Number,
      min: 30,
      max: 200
    },
    unit: {
      type: String,
      default: 'mmHg'
    }
  },
  bloodSugar: {
    value: {
      type: Number,
      min: 0,
      max: 1000
    },
    unit: {
      type: String,
      default: 'mg/dL'
    },
    type: {
      type: String,
      enum: ['fasting', 'post_meal', 'random', 'hba1c'],
      default: 'random'
    }
  },
  weight: {
    value: {
      type: Number,
      min: 10,
      max: 500
    },
    unit: {
      type: String,
      default: 'kg'
    }
  },
  height: {
    value: {
      type: Number,
      min: 50,
      max: 300
    },
    unit: {
      type: String,
      default: 'cm'
    }
  },
  temperature: {
    value: {
      type: Number,
      min: 30,
      max: 45
    },
    unit: {
      type: String,
      default: '°C'
    }
  },
  heartRate: {
    value: {
      type: Number,
      min: 30,
      max: 200
    },
    unit: {
      type: String,
      default: 'bpm'
    }
  },
  oxygenSaturation: {
    value: {
      type: Number,
      min: 70,
      max: 100
    },
    unit: {
      type: String,
      default: '%'
    }
  },
  notes: {
    type: String,
    default: ''
  },
  tags: [{
    type: String
  }],
  isManualEntry: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Add index for efficient querying
vitalsSchema.index({ userId: 1, date: -1 });

export default mongoose.model('Vitals', vitalsSchema);

