
import { GoogleGenAI, Type } from "@google/genai";
import { AlchemicalLore, Element } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAlchemicalLore(elementName: string): Promise<AlchemicalLore> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the subconscious of a creative mind. Explain the concept of "${elementName}". Give a short, deep/witty description and one "Mind Fact".`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            fact: { type: Type.STRING },
          },
          required: ["description", "fact"],
        },
      },
    });
    return JSON.parse(response.text.trim());
  } catch (error) {
    return {
      description: `A unique manifestation within the depths of Avery's Mind.`,
      fact: "Every thought is a seed for another."
    };
  }
}

export async function getDynamicCombination(a: string, b: string): Promise<{ name: string, emoji: string, color: string }> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the Architect of Avery's Mind. Combine the concepts "${a}" and "${b}" into a single new concept. 
      The result should be logical but creative. 
      Return a name, a single representative emoji, and a Tailwind background color class (e.g., 'bg-red-500').`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            emoji: { type: Type.STRING },
            color: { type: Type.STRING },
          },
          required: ["name", "emoji", "color"],
        },
      },
    });
    return JSON.parse(response.text.trim());
  } catch (error) {
    return { name: "Mystery", emoji: "❓", color: "bg-slate-500" };
  }
}
