const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is working!', status: 'OK' });
});

// Auth routes
app.post('/api/auth/signin', (req, res) => {
  res.json({ 
    message: 'Login successful',
    token: 'test-token-123',
    user: { id: '1', name: 'Test User', email: 'test@example.com', role: 'user' }
  });
});

app.post('/api/auth/signup', (req, res) => {
  res.json({ 
    message: 'Registration successful',
    token: 'test-token-123',
    user: { id: '1', name: 'Test User', email: 'test@example.com', role: 'user' }
  });
});

// Medical files routes
app.post('/api/medical-files/upload', (req, res) => {
  console.log('File upload request received');
  res.json({ 
    message: 'File uploaded successfully!',
    file: { 
      id: 'test-file-123', 
      fileName: 'test.pdf',
      fileUrl: 'https://example.com/test.pdf',
      reportType: 'blood_test',
      testDate: new Date().toISOString(),
      isAnalyzed: false
    }
  });
});

app.get('/api/medical-files', (req, res) => {
  res.json({ 
    files: [],
    total: 0,
    message: 'Medical files endpoint working'
  });
});

// Vitals routes
app.get('/api/vitals', (req, res) => {
  res.json({ 
    vitals: [],
    total: 0,
    message: 'Vitals endpoint working'
  });
});

app.post('/api/vitals', (req, res) => {
  console.log('Vitals data received:', req.body);
  res.json({ 
    message: 'Vitals recorded successfully!',
    vitals: { 
      id: 'test-vital-123',
      ...req.body,
      date: new Date().toISOString()
    }
  });
});

app.get('/api/vitals/timeline/health', (req, res) => {
  res.json({ 
    timeline: [],
    total: 0,
    message: 'Timeline endpoint working'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Minimal Server is running on port ${PORT}`);
  console.log(`✅ Test: http://localhost:${PORT}/api/test`);
  console.log(`✅ Auth: http://localhost:${PORT}/api/auth/signin`);
  console.log(`✅ Upload: http://localhost:${PORT}/api/medical-files/upload`);
});

