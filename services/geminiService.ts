import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const askCurator = async (question: string): Promise<string> => {
  try {
    const client = getClient();
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: "You are an expert Art Curator for 'The Art Gallery'. You are knowledgeable about ancient, renaissance, modern, and futuristic art. Keep your answers concise, elegant, and educational. Use a sophisticated tone.",
      }
    });
    return response.text || "I apologize, I cannot access that information at the moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The curator is currently unavailable. Please check your connection.";
  }
};
