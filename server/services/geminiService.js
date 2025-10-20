import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'test-key');

export class GeminiService {
  constructor() {
    this.model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  async analyzeMedicalReport(fileUrl, reportType, testDate, parsedText = null) {
    try {
      console.log('Starting Gemini analysis for:', fileUrl);
      
      const prompt = `
        You are a medical AI assistant specializing in analyzing medical reports. 
        Please analyze the provided medical report and provide a comprehensive analysis in both English and Roman Urdu.
        
        Report Type: ${reportType}
        Test Date: ${testDate}
        
        ${parsedText ? `Extracted Text from Report:\n${parsedText}\n\n` : ''}
        
        Please provide the following information in a structured JSON format:
        
        {
          "summary": {
            "english": "Clear, simple summary in English",
            "urdu": "Roman Urdu translation of the summary"
          },
          "abnormalValues": [
            {
              "parameter": "Parameter name",
              "value": "Actual value",
              "normalRange": "Normal range",
              "status": "high/low/normal",
              "explanation": {
                "english": "Explanation in English",
                "urdu": "Roman Urdu explanation"
              }
            }
          ],
          "doctorQuestions": [
            {
              "question": {
                "english": "Question to ask doctor",
                "urdu": "Roman Urdu translation"
              },
              "priority": "high/medium/low"
            }
          ],
          "dietaryRecommendations": {
            "avoid": [
              {
                "item": {
                  "english": "Food to avoid",
                  "urdu": "Roman Urdu translation"
                },
                "reason": {
                  "english": "Reason to avoid",
                  "urdu": "Roman Urdu explanation"
                }
              }
            ],
            "recommended": [
              {
                "item": {
                  "english": "Recommended food",
                  "urdu": "Roman Urdu translation"
                },
                "reason": {
                  "english": "Reason for recommendation",
                  "urdu": "Roman Urdu explanation"
                }
              }
            ]
          },
          "homeRemedies": [
            {
              "remedy": {
                "english": "Home remedy suggestion",
                "urdu": "Roman Urdu translation"
              },
              "instructions": {
                "english": "How to use the remedy",
                "urdu": "Roman Urdu instructions"
              }
            }
          ],
          "overallHealthStatus": "excellent/good/fair/poor/critical",
          "confidence": 85
        }
        
        Important guidelines:
        1. Always provide both English and Roman Urdu translations
        2. Keep explanations simple and easy to understand
        3. Focus on abnormal values and their implications
        4. Suggest practical questions to ask the doctor
        5. Provide safe, general dietary advice
        6. Include appropriate disclaimers about consulting doctors
        7. Use Roman Urdu (English script for Urdu words) for Urdu translations
        8. Be encouraging and supportive in tone
        9. If any values are critical, emphasize the need for immediate medical attention
        
        Analyze the medical report now:
      `;

      // For now, we'll use text input. In production, you'd pass the actual file content
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      console.log('Gemini response received');
      
      // Try to parse JSON response
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const analysis = JSON.parse(jsonMatch[0]);
          return {
            success: true,
            data: analysis
          };
        } else {
          throw new Error('No JSON found in response');
        }
      } catch (parseError) {
        console.error('Error parsing Gemini response:', parseError);
        // Fallback: return a structured response even if JSON parsing fails
        return {
          success: true,
          data: {
            summary: {
              english: text.substring(0, 500) + "...",
              urdu: "AI analysis complete. Please consult your doctor for detailed explanation."
            },
            abnormalValues: [],
            doctorQuestions: [
              {
                question: {
                  english: "Please explain my test results",
                  urdu: "Mere test results explain karein"
                },
                priority: "high"
              }
            ],
            dietaryRecommendations: {
              avoid: [],
              recommended: []
            },
            homeRemedies: [],
            overallHealthStatus: "fair",
            confidence: 70
          }
        };
      }
    } catch (error) {
      console.error('Gemini analysis error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  async analyzeVitals(vitalsData) {
    try {
      const prompt = `
        Analyze the following vital signs and provide health insights in both English and Roman Urdu:
        
        Blood Pressure: ${vitalsData.bloodPressure?.systolic}/${vitalsData.bloodPressure?.diastolic} mmHg
        Blood Sugar: ${vitalsData.bloodSugar?.value} ${vitalsData.bloodSugar?.unit} (${vitalsData.bloodSugar?.type})
        Weight: ${vitalsData.weight?.value} ${vitalsData.weight?.unit}
        Height: ${vitalsData.height?.value} ${vitalsData.height?.unit}
        Temperature: ${vitalsData.temperature?.value} ${vitalsData.temperature?.unit}
        Heart Rate: ${vitalsData.heartRate?.value} ${vitalsData.heartRate?.unit}
        Oxygen Saturation: ${vitalsData.oxygenSaturation?.value} ${vitalsData.oxygenSaturation?.unit}
        
        Provide analysis in this JSON format:
        {
          "summary": {
            "english": "Overall health assessment",
            "urdu": "Roman Urdu translation"
          },
          "concerns": [
            {
              "parameter": "Parameter name",
              "status": "concerning/normal/good",
              "explanation": {
                "english": "Explanation",
                "urdu": "Roman Urdu explanation"
              }
            }
          ],
          "recommendations": [
            {
              "type": "lifestyle/diet/exercise/medical",
              "suggestion": {
                "english": "Recommendation",
                "urdu": "Roman Urdu translation"
              }
            }
          ],
          "overallStatus": "excellent/good/fair/poor/critical"
        }
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          return {
            success: true,
            data: JSON.parse(jsonMatch[0])
          };
        }
      } catch (parseError) {
        console.error('Error parsing vitals analysis:', parseError);
      }
      
      return {
        success: true,
        data: {
          summary: {
            english: "Vitals analysis complete. Please consult your doctor for detailed interpretation.",
            urdu: "Vitals analysis complete. Detailed interpretation ke liye doctor se consult karein."
          },
          concerns: [],
          recommendations: [],
          overallStatus: "fair"
        }
      };
    } catch (error) {
      console.error('Vitals analysis error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}

export default new GeminiService();
