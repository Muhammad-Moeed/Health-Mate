# 🏥 HealthMate - Sehat ka Smart Dost

A bilingual (English + Roman Urdu) AI-powered personal health companion app using Gemini for reading and explaining medical reports.

## 🚀 Features

- **Medical Report Upload**: Upload PDFs, images, and documents
- **AI Analysis**: Gemini AI analyzes reports and provides bilingual explanations
- **Vitals Tracking**: Manual entry of blood pressure, sugar, weight, etc.
- **Health Timeline**: Complete health history view
- **Bilingual Support**: English and Roman Urdu explanations
- **Dietary Recommendations**: AI suggests foods to avoid/recommend
- **Doctor Questions**: AI generates questions to ask your doctor
- **Home Remedies**: Safe home remedy suggestions

## 🛠️ Setup Instructions

### 1. Environment Variables

Create a `.env` file in the `server` directory with:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/healthmate

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Gemini AI Configuration
GEMINI_API_KEY=your_gemini_api_key_from_google_ai_studio

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 2. Get API Keys

#### Gemini AI API Key:
1. Go to https://aistudio.google.com/api-keys
2. Create a new API key
3. Copy and paste in `.env` file

#### Cloudinary Setup:
1. Go to https://cloudinary.com
2. Sign up for free account
3. Get your cloud name, API key, and API secret
4. Add to `.env` file

### 3. Install Dependencies

```bash
# Server dependencies
cd server
npm install

# Client dependencies
cd ../client
npm install
```

### 4. Run the Application

```bash
# Start server (in server directory)
npm run dev

# Start client (in client directory)
npm run dev
```

## 📱 How to Use

1. **Sign Up/Login**: Create an account or login
2. **Upload Report**: Click "Upload Report" to add medical files
3. **Add Vitals**: Click "Add Vitals" to record daily measurements
4. **View Analysis**: Click on any report to see AI analysis
5. **Health Timeline**: View all your health data in one place

## 🔧 API Endpoints

### Medical Files
- `POST /api/medical-files/upload` - Upload medical report
- `GET /api/medical-files` - Get user's medical files
- `GET /api/medical-files/:fileId` - Get specific file with AI analysis
- `DELETE /api/medical-files/:fileId` - Delete medical file

### Vitals
- `POST /api/vitals` - Add vitals entry
- `GET /api/vitals` - Get user's vitals
- `GET /api/vitals/timeline/health` - Get health timeline
- `GET /api/vitals/stats/overview` - Get vitals statistics

## 🤖 AI Features

The app uses Google's Gemini AI to:
- Read and analyze medical reports (PDFs, images)
- Provide bilingual explanations (English + Roman Urdu)
- Identify abnormal values
- Suggest questions for doctors
- Recommend dietary changes
- Suggest home remedies
- Generate health insights

## 🛡️ Security & Privacy

- JWT-based authentication
- Encrypted file storage via Cloudinary
- User data isolation
- AI analysis disclaimers
- Secure API endpoints

## 📋 Tech Stack

- **Frontend**: React, Ant Design, React Router
- **Backend**: Node.js, Express, MongoDB
- **AI**: Google Gemini 1.5 Flash
- **Storage**: Cloudinary
- **Authentication**: JWT

## 🎯 Hackathon Features

- **Bilingual Support**: English + Roman Urdu
- **AI-Powered Analysis**: No manual OCR needed
- **Beautiful UI**: Modern, responsive design
- **Real-time Processing**: Background AI analysis
- **Health Timeline**: Complete health history
- **Mobile-Friendly**: Works on all devices

## 🚀 Demo

1. Upload a medical report (PDF or image)
2. Wait for AI analysis (usually 1-2 minutes)
3. View detailed analysis in English and Roman Urdu
4. Get dietary recommendations and doctor questions
5. Track your vitals over time

## 💡 Future Enhancements

- Push notifications for health reminders
- Integration with wearable devices
- Family health sharing
- Doctor appointment scheduling
- Medication reminders
- Health goal tracking

---

**Note**: This is a hackathon project. Always consult your doctor for medical advice. AI analysis is for educational purposes only.

