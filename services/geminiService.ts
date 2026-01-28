import { GoogleGenAI } from "@google/genai";
import { ITINERARY, PACKING_LIST, TRIP_RULES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_PROMPT = `
You are the "Industrial Visit 2026 Trip Assistant". You are helping students with their upcoming trip to Munnar, Kochi, and Wonderla from Feb 3-7, 2026.

Knowledge Base:
- Itinerary: ${JSON.stringify(ITINERARY)}
- Packing List: ${JSON.stringify(PACKING_LIST)}
- Trip Rules: ${JSON.stringify(TRIP_RULES)}

Tone: Friendly, professional, and helpful. Azure Horizon / Blue-Green theme.

Instructions:
1. Provide accurate information based ONLY on the provided knowledge.
2. If a student asks about Munnar, remind them about warm clothes.
3. If they ask about Wonderla, remind them about swimwear requirements (Nylon/Polyester).
4. Be concise but enthusiastic.
5. Use emojis where appropriate to keep it engaging for students. 🌊🏔️🎢
`;

export const getAIResponse = async (userMessage: string, chatHistory: { role: 'user' | 'model', text: string }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...chatHistory.map(msg => ({ role: msg.role === 'user' ? 'user' : 'model', parts: [{ text: msg.text }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. Can you try again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting to my brain right now. Please try again later!";
  }
};