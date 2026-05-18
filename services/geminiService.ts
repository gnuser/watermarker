import { GoogleGenAI, Type } from "@google/genai";

// Safely initialize the client only when needed to avoid issues if key is missing initially
const getClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWatermarkSuggestions = async (purpose: string): Promise<string[]> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key found");
    return [
      `ONLY FOR ${purpose.toUpperCase()} USE`,
      `SUBMITTED FOR ${purpose.toUpperCase()}`,
      `COPY FOR ${purpose.toUpperCase()} - DO NOT REUSE`
    ];
  }

  try {
    const ai = getClient();
    const prompt = `Generate 5 short, professional, and secure watermark texts for an ID document used for: "${purpose}". 
    The texts should discourage misuse. 
    Examples: "FOR BANK USE ONLY", "RENTAL APPLICATION [DATE]".
    Return only the array of strings.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    
    return JSON.parse(jsonText) as string[];

  } catch (error) {
    console.error("Gemini suggestion error:", error);
    // Fallback if API fails
    return [
      `ONLY FOR ${purpose.toUpperCase()}`,
      `VERIFICATION PURPOSE: ${purpose.toUpperCase()}`,
      `ID COPY FOR ${purpose.toUpperCase()}`
    ];
  }
};