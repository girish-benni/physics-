
import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const generateGeminiResponse = async (prompt: string): Promise<string> => {
  if (!ai) {
    return "Gemini API key is not configured. Please set the VITE_GEMINI_API_KEY environment variable to use this feature.";
  }
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    if (error instanceof Error && error.message.includes("API key")) {
        return "The Gemini API key is invalid or has been revoked. Please check your configuration.";
    }
    return "An error occurred while contacting Gemini. Please try again later.";
  }
};
