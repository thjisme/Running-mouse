
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize with a named parameter using process.env.API_KEY directly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCopilotCommentary = async (event: 'start' | 'crash' | 'milestone', score: number) => {
  try {
    const prompt = `You are a tiny, hyper-cute hamster co-pilot named "Mochi" in a magical cloud-car.
    The current game event is: ${event}. 
    Current score: ${score}.
    Generate a very short (max 10 words), adorable, and encouraging reaction in a "Kawaii" style.
    Use emojis. 
    If it's a crash, be supportive but funny. 
    If it's a milestone, be super excited.`;

    // Query GenAI with both the model name and prompt in a single call.
    // maxOutputTokens is removed to avoid issues with thinking budget for short tasks.
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 1,
      }
    });

    // Access the .text property directly to get the generated content
    return response.text || "Let's go, bestie! 🚗✨";
  } catch (error) {
    console.error("Gemini commentary error:", error);
    return "You're doing great! ✨";
  }
};
