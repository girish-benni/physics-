
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;
if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("API_KEY environment variable not set. Gemini features will be disabled.");
}

export class GeminiError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = 'GeminiError';
  }
}

export const generateGeminiResponse = async (prompt: string): Promise<string> => {
  if (!ai) {
    throw new GeminiError(
      "Gemini API key is not configured. Please set the API_KEY environment variable to use this feature."
    );
  }

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  const text = response.text;
  if (text === undefined || text === null || text.trim() === '') {
    throw new GeminiError("Gemini returned an empty response. The content may have been filtered.");
  }

  return text;
};
