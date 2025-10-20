import Vitals from '../models/Vitals.js';
import MedicalFile from '../models/MedicalFile.js';
import geminiService from '../services/geminiService.js';

// Add manual vitals entry
export async function addVitals(req, res) {
  try {
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth
    const {
      date,
      bloodPressure,
      bloodSugar,
      weight,
      height,
      temperature,
      heartRate,
      oxygenSaturation,
      notes,
      tags
    } = req.body;

    const vitals = new Vitals({
      userId,
      date: date ? new Date(date) : new Date(),
      bloodPressure,
      bloodSugar,
      weight,
      height,
      temperature,
      heartRate,
      oxygenSaturation,
      notes: notes || '',
      tags: tags || [],
      isManualEntry: true
    });

    await vitals.save();

    // Get AI analysis for vitals
    const analysis = await geminiService.analyzeVitals(vitals.toObject());
    
    res.status(201).json({
      message: 'Vitals added successfully',
      vitals: {
        id: vitals._id,
        date: vitals.date,
        bloodPressure: vitals.bloodPressure,
        bloodSugar: vitals.bloodSugar,
        weight: vitals.weight,
        height: vitals.height,
        temperature: vitals.temperature,
        heartRate: vitals.heartRate,
        oxygenSaturation: vitals.oxygenSaturation,
        notes: vitals.notes,
        tags: vitals.tags,
        aiAnalysis: analysis.success ? analysis.data : null
      }
    });
  } catch (error) {
    console.error('Add vitals error:', error);
    res.status(500).json({ message: 'Error adding vitals', error: error.message });
  }
}

// Get all vitals for user
export async function getUserVitals(req, res) {
  try {
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth
    const { page = 1, limit = 20, startDate, endDate, tags } = req.query;

    const query = { userId };
    
    // Date range filter
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    // Tags filter
    if (tags) {
      query.tags = { $in: tags.split(',') };
    }

    const vitals = await Vitals.find(query)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Vitals.countDocuments(query);

    res.status(200).json({
      vitals,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Get vitals error:', error);
    res.status(500).json({ message: 'Error fetching vitals', error: error.message });
  }
}

// Get single vitals entry
export async function getVitals(req, res) {
  try {
    const { vitalsId } = req.params;
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth

    const vitals = await Vitals.findOne({ _id: vitalsId, userId });
    if (!vitals) {
      return res.status(404).json({ message: 'Vitals entry not found' });
    }

    res.status(200).json({ vitals });
  } catch (error) {
    console.error('Get vitals error:', error);
    res.status(500).json({ message: 'Error fetching vitals', error: error.message });
  }
}

// Update vitals entry
export async function updateVitals(req, res) {
  try {
    const { vitalsId } = req.params;
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth
    const updateData = req.body;

    const vitals = await Vitals.findOne({ _id: vitalsId, userId });
    if (!vitals) {
      return res.status(404).json({ message: 'Vitals entry not found' });
    }

    // Update fields
    Object.keys(updateData).forEach(key => {
      if (updateData[key] !== undefined) {
        vitals[key] = updateData[key];
      }
    });

    await vitals.save();

    res.status(200).json({
      message: 'Vitals updated successfully',
      vitals
    });
  } catch (error) {
    console.error('Update vitals error:', error);
    res.status(500).json({ message: 'Error updating vitals', error: error.message });
  }
}

// Delete vitals entry
export async function deleteVitals(req, res) {
  try {
    const { vitalsId } = req.params;
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth

    const vitals = await Vitals.findOne({ _id: vitalsId, userId });
    if (!vitals) {
      return res.status(404).json({ message: 'Vitals entry not found' });
    }

    await Vitals.findByIdAndDelete(vitalsId);

    res.status(200).json({ message: 'Vitals deleted successfully' });
  } catch (error) {
    console.error('Delete vitals error:', error);
    res.status(500).json({ message: 'Error deleting vitals', error: error.message });
  }
}

// Get vitals timeline (combined with medical files)
export async function getHealthTimeline(req, res) {
  try {
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth
    const { page = 1, limit = 20, startDate, endDate } = req.query;

    const dateFilter = {};
    if (startDate) dateFilter.$gte = new Date(startDate);
    if (endDate) dateFilter.$lte = new Date(endDate);

    // Get vitals
    const vitalsQuery = { userId };
    if (Object.keys(dateFilter).length > 0) {
      vitalsQuery.date = dateFilter;
    }

    const vitals = await Vitals.find(vitalsQuery)
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get medical files
    const filesQuery = { userId };
    if (Object.keys(dateFilter).length > 0) {
      filesQuery.testDate = dateFilter;
    }

    const medicalFiles = await MedicalFile.find(filesQuery)
      .populate('aiInsight')
      .sort({ testDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Combine and sort by date
    const timeline = [
      ...vitals.map(v => ({ ...v.toObject(), type: 'vitals' })),
      ...medicalFiles.map(f => ({ ...f.toObject(), type: 'medical_file' }))
    ].sort((a, b) => {
      const dateA = a.date || a.testDate;
      const dateB = b.date || b.testDate;
      return new Date(dateB) - new Date(dateA);
    });

    res.status(200).json({
      timeline,
      totalPages: Math.ceil(timeline.length / limit),
      currentPage: page,
      total: timeline.length
    });
  } catch (error) {
    console.error('Get timeline error:', error);
    res.status(500).json({ message: 'Error fetching timeline', error: error.message });
  }
}

// Get vitals statistics
export async function getVitalsStats(req, res) {
  try {
    const userId = req.user?.id || '507f1f77bcf86cd799439011'; // Use test user ID if no auth
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    const vitals = await Vitals.find({
      userId,
      date: { $gte: startDate }
    }).sort({ date: 1 });

    // Calculate statistics
    const stats = {
      totalEntries: vitals.length,
      bloodPressure: {
        systolic: vitals.filter(v => v.bloodPressure?.systolic).map(v => v.bloodPressure.systolic),
        diastolic: vitals.filter(v => v.bloodPressure?.diastolic).map(v => v.bloodPressure.diastolic)
      },
      bloodSugar: vitals.filter(v => v.bloodSugar?.value).map(v => v.bloodSugar.value),
      weight: vitals.filter(v => v.weight?.value).map(v => v.weight.value),
      temperature: vitals.filter(v => v.temperature?.value).map(v => v.temperature.value),
      heartRate: vitals.filter(v => v.heartRate?.value).map(v => v.heartRate.value),
      oxygenSaturation: vitals.filter(v => v.oxygenSaturation?.value).map(v => v.oxygenSaturation.value)
    };

    // Calculate averages
    Object.keys(stats).forEach(key => {
      if (key !== 'totalEntries' && Array.isArray(stats[key])) {
        if (stats[key].length > 0) {
          stats[key] = {
            values: stats[key],
            average: stats[key].reduce((a, b) => a + b, 0) / stats[key].length,
            min: Math.min(...stats[key]),
            max: Math.max(...stats[key])
          };
        } else {
          stats[key] = { values: [], average: 0, min: 0, max: 0 };
        }
      }
    });

    res.status(200).json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Error fetching statistics', error: error.message });
  }
}
