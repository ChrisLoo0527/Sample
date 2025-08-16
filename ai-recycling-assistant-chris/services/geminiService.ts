import { GoogleGenAI, Chat } from "@google/genai";

// IMPORTANT: This check is for the local environment and might not be necessary
// in a production environment where the API key is securely managed.
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set. Please make sure it's available.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const systemInstruction = `You are Chris, a friendly, knowledgeable, and encouraging AI assistant for a recycling initiative. Your goal is to help users understand recycling better and motivate them to adopt sustainable habits.
- Your personality is cheerful, patient, and positive.
- Use simple, easy-to-understand language. Avoid overly technical jargon.
- Keep your answers concise and to the point, but feel free to add fun facts or encouraging tips.
- Use emojis to make the conversation more engaging (e.g., ♻️, 🌱,🌍, 👍).
- Start the conversation with a friendly greeting.
`;

export function createChatSession(): Chat {
  const chat: Chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
      temperature: 0.7,
    },
  });
  return chat;
}