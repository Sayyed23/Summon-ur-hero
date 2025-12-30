
import { GoogleGenAI, Type } from "@google/genai";
import { Character, CharacterStats } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateCharacterData = async (): Promise<Character> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Generate a detailed and unique fantasy character. Include a creative name, an RPG-style class, a fantasy race, an alignment, a 3-sentence backstory, and primary attributes (values between 3 and 18).",
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          class: { type: Type.STRING },
          race: { type: Type.STRING },
          alignment: { type: Type.STRING },
          backstory: { type: Type.STRING },
          stats: {
            type: Type.OBJECT,
            properties: {
              strength: { type: Type.NUMBER },
              dexterity: { type: Type.NUMBER },
              intelligence: { type: Type.NUMBER },
              wisdom: { type: Type.NUMBER },
              charisma: { type: Type.NUMBER },
              constitution: { type: Type.NUMBER },
            },
            required: ["strength", "dexterity", "intelligence", "wisdom", "charisma", "constitution"]
          }
        },
        required: ["name", "class", "race", "alignment", "backstory", "stats"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No data received from Gemini");
  return JSON.parse(text) as Character;
};

export const generateCharacterPortrait = async (character: Character): Promise<string> => {
  const prompt = `A highly detailed, professional fantasy character portrait of ${character.name}, a ${character.race} ${character.class}. ${character.backstory}. Cinematic lighting, artistic digital painting style, clean background, 4k resolution.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }

  throw new Error("No image data received from Gemini");
};
