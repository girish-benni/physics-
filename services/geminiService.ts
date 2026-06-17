
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("API_KEY environment variable not set. Gemini features will be disabled.");
}

export const generateGeminiResponse = async (prompt: string): Promise<string> => {
  if (!ai) {
    return "Gemini API key is not configured. Please set the API_KEY environment variable to use this feature.";
  }
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred while contacting Gemini: ${error.message}`;
    }
    return "An unknown error occurred while contacting Gemini.";
  }
};
