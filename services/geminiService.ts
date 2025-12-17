
import { GoogleGenAI, Type } from "@google/genai";
import type { PaletteResponse } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const paletteSchema = {
  type: Type.OBJECT,
  properties: {
    colors: {
      type: Type.ARRAY,
      description: "An array of exactly 5 hex color codes, each starting with #.",
      items: {
        type: Type.STRING,
      },
    },
    justification: {
      type: Type.STRING,
      description: "A brief aesthetics justification for the choice of palette.",
    },
  },
  required: ['colors', 'justification'],
};

export const generatePalette = async (mood: string): Promise<PaletteResponse> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a color palette for the following mood or keyword: "${mood}"`,
      config: {
        systemInstruction: "You are a professional graphic designer and color theory expert. Your task is to generate unique and appealing color palettes based solely on the user's mood or keyword input. Always output a JSON object containing exactly 5 hex color codes and provide a brief aesthetics justification for the choice of palette.",
        responseMimeType: "application/json",
        responseSchema: paletteSchema,
      },
    });

    const jsonString = response.text.trim();
    const parsedResponse: PaletteResponse = JSON.parse(jsonString);
    
    if (!parsedResponse.colors || parsedResponse.colors.length !== 5) {
      throw new Error("API returned an invalid number of colors.");
    }

    return parsedResponse;
  } catch (error) {
    console.error("Error generating palette:", error);
    throw new Error("Failed to communicate with the AI model. Please check your API key and network connection.");
  }
};
