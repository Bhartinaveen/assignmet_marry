import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { ICustomer } from '../models/Customer';

dotenv.config();

// Initialize the Google Gen AI client
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY ? { apiKey: process.env.GEMINI_API_KEY } : {});

const MODEL_NAME = 'gemma-4-26b-a4b-it'; // Recommended model for general text tasks

export const getSmartRanking = async (profileA: ICustomer, profileB: ICustomer) => {
  const prompt = `
Analyze these two matrimonial profiles and return a JSON object containing exactly these fields:
- "score": A compatibility score out of 100 (number)
- "strengths": Array of strings detailing why they match
- "risks": Array of strings detailing potential mismatch areas
- "explanation": A concise string explaining why they are a good match (can use bullet points)
- "intro": A short, personalized introduction email to ${profileA.firstName} suggesting ${profileB.firstName}. Keep it professional yet warm.

Profile A:
Gender: ${profileA.gender}
Age: ${profileA.age}
Religion: ${profileA.religion}
City: ${profileA.city}
Education: ${profileA.degree}
Income: ${profileA.income}
Want Kids: ${profileA.wantKids}
Open to Relocate: ${profileA.openToRelocate}

Profile B:
Gender: ${profileB.gender}
Age: ${profileB.age}
Religion: ${profileB.religion}
City: ${profileB.city}
Education: ${profileB.degree}
Income: ${profileB.income}
Want Kids: ${profileB.wantKids}
Open to Relocate: ${profileB.openToRelocate}

Return only valid JSON.
`;

  try {
    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
    });

    const text = response.text || '{}';
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating smart ranking from Gemini:", error);
    return { 
      score: 0, 
      strengths: [], 
      risks: [], 
      explanation: "Could not generate explanation due to high traffic.", 
      intro: "Could not generate personalized introduction due to high traffic.",
      error: true 
    };
  }
};

export const getMatchExplanation = async (profileA: ICustomer, profileB: ICustomer) => {
    const prompt = `
Explain why ${profileA.firstName} and ${profileB.firstName} are a good matrimonial match. Keep it concise, using bullet points for reasons.

Profile A: Age ${profileA.age}, Religion ${profileA.religion}, City ${profileA.city}, Education ${profileA.degree}, Want Kids ${profileA.wantKids}
Profile B: Age ${profileB.age}, Religion ${profileB.religion}, City ${profileB.city}, Education ${profileB.degree}, Want Kids ${profileB.wantKids}
`;

  try {
    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating explanation from Gemini:", error);
    return "Could not generate explanation.";
  }
};

export const getPersonalizedIntro = async (profileA: ICustomer, profileB: ICustomer) => {
    const prompt = `
Write a short, personalized introduction email to ${profileA.firstName} suggesting ${profileB.firstName} as a matrimonial match. 
Mention specific details like their shared religion (${profileA.religion}), education level, or family values based on the following:

${profileA.firstName} preferences: Relocate: ${profileA.openToRelocate}, Kids: ${profileA.wantKids}
${profileB.firstName} details: Works as ${profileB.designation} at ${profileB.currentCompany}, Relocate: ${profileB.openToRelocate}, Kids: ${profileB.wantKids}

Keep it professional yet warm.
`;

  try {
    const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating intro from Gemini:", error);
    return "Could not generate personalized introduction.";
  }
};
