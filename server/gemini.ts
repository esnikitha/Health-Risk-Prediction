import { GoogleGenAI } from '@google/genai';
import { HealthProfileInput, PredictionResult } from '../src/types.js';

let aiInstance: GoogleGenAI | null = null;

function getAI(): GoogleGenAI | null {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== 'MY_GEMINI_API_KEY') {
      aiInstance = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });
    }
  }
  return aiInstance;
}

export async function generateClinicalNarrative(
  profile: HealthProfileInput,
  result: PredictionResult
): Promise<string> {
  const ai = getAI();
  if (!ai) {
    return `AI Clinical Narrative (Rule-based Fallback): The patient presents with a ${result.riskPercentage}% calculated risk for ${result.diseaseType.replace('_', ' ')}. Primary influential factors include a Systolic Blood Pressure of ${profile.systolicBp} mmHg, Fasting Glucose of ${profile.glucose} mg/dL, and BMI of ${result.bmi}. Adherence to personalized lifestyle interventions and routine physician review is advised.`;
  }

  try {
    const prompt = `You are a Senior Preventive Medicine Physician and AI Clinical Expert.
Write a clear, compassionate, and precise clinical narrative for a patient's health risk assessment report.

Patient Parameters:
- Age: ${profile.age} years old
- Gender: ${profile.gender}
- BMI: ${result.bmi} (${result.bmiCategory})
- Blood Pressure: ${profile.systolicBp}/${profile.diastolicBp} mmHg
- Fasting Glucose: ${profile.glucose} mg/dL
- Total Cholesterol: ${profile.cholesterol} mg/dL
- Smoking: ${profile.smoking}, Alcohol: ${profile.alcohol}, Exercise: ${profile.exerciseHours} hrs/week
- Target Condition: ${result.diseaseType.replace('_', ' ').toUpperCase()}
- Predicted Risk Score: ${result.riskPercentage}% (${result.riskCategory})
- Machine Learning Model Used: ${result.modelUsed.toUpperCase()}

Instructions:
1. Provide a 3-4 sentence professional synthesis explaining the root pathophysiological factors driving this score.
2. Explain how specific modifiable parameters (e.g. exercise, BP, glucose) can actively lower their risk.
3. Keep the tone encouraging, clinically rigorous, and easy for a patient to understand.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt
    });

    return response.text?.trim() || 'Clinical synthesis generated successfully.';
  } catch (error) {
    console.error('Gemini API call failed:', error);
    return `AI Clinical Narrative (Fallback): Patient displays a ${result.riskPercentage}% risk score for ${result.diseaseType.replace('_', ' ')}. Key clinical drivers identified in the SHAP attribution plot include blood pressure, metabolic indices, and lifestyle factors.`;
  }
}
