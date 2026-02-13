
import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResponse } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPrediction = async (year: string, focusPlanet?: string): Promise<PredictionResponse> => {
  const model = "gemini-3-pro-preview";
  
  const prompt = `Act as a world-class futurist and astrophysicist. 
  Provide a detailed prediction for the year ${year}.
  ${focusPlanet ? `Focus specifically on the state and human relationship with ${focusPlanet}.` : ""}
  
  Predict the following:
  1. The state of the solar system (astronomical changes, solar health).
  2. Status of human civilization (population, locations, biology).
  3. Key technological milestones achieved by this time.
  4. Potential cosmic threats or challenges.
  5. A poetic but scientifically grounded summary of this era.

  Return the data in a structured JSON format.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      thinkingConfig: { thinkingBudget: 20000 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          year: { type: Type.STRING },
          solarSystemState: { type: Type.STRING },
          humanStatus: { type: Type.STRING },
          technologicalMilestones: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          cosmicThreats: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          summary: { type: Type.STRING }
        },
        required: ["year", "solarSystemState", "humanStatus", "technologicalMilestones", "cosmicThreats", "summary"]
      }
    }
  });

  try {
    const text = response.text;
    return JSON.parse(text) as PredictionResponse;
  } catch (e) {
    console.error("Failed to parse AI response:", e);
    throw new Error("The cosmic signals were garbled. Please try again.");
  }
};
