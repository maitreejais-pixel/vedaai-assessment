import { GoogleGenAI, type Part } from "@google/genai";

export function gemini(): GoogleGenAI {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY is not configured");
  return new GoogleGenAI({ apiKey: key });
}

export function modelName(): string {
  return process.env.GEMINI_MODEL || "gemini-3.6-flash";
}

/**
 * Converts a base64 Data URL into an inlineData Part for @google/genai calls.
 */
export function imagePart(dataUrl: string): Part {
  const match = dataUrl.match(/^data:(.*?);base64,(.*)$/);
  if (!match) {
    throw new Error("Invalid base64 data URL format");
  }

  return {
    inlineData: {
      mimeType: match[1] || "image/png",
      data: match[2],
    },
  };
}

/**
 * Default JSON configuration for generateContent request options.
 */
export function jsonConfig() {
  return {
    responseMimeType: "application/json" as const,
  };
}
