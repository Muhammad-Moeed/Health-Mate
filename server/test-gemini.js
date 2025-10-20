// Test Gemini AI integration
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'your-api-key-here');

async function testGemini() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = "Hello, can you analyze a simple medical report? Just say 'Gemini AI is working!'";
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ Gemini AI Response:', text);
    console.log('🎉 Gemini AI integration is working!');
  } catch (error) {
    console.error('❌ Gemini AI Error:', error.message);
    console.log('Please check your API key in .env file');
  }
}

testGemini();

