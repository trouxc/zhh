import { GoogleGenAI, Type } from "@google/genai";
import { Seminar } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const bilingualStringSchema = {
    type: Type.OBJECT,
    properties: {
        en: { 
            type: Type.STRING,
            description: "The English version of the text."
        },
        ar: {
            type: Type.STRING,
            description: "The Arabic translation of the text."
        },
    },
    required: ["en", "ar"],
};

const seminarSchema = {
  type: Type.OBJECT,
  properties: {
    mainTitle: {
      ...bilingualStringSchema,
      description: "The main, overarching title for the entire seminar in both English and Arabic.",
    },
    slides: {
      type: Type.ARRAY,
      description: "An array of slides that make up the seminar.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: {
            ...bilingualStringSchema,
            description: "The title for this specific slide in both English and Arabic.",
          },
          content: {
            type: Type.ARRAY,
            description: "An array of bilingual objects, where each object is a bullet point for the slide's content.",
            items: bilingualStringSchema,
          },
        },
        required: ["title", "content"],
      },
    },
  },
  required: ["mainTitle", "slides"],
};

export const generateSeminar = async (description: string): Promise<Seminar> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a complete, professional seminar with exactly 10 slides based on this topic: "${description}". The output must be bilingual, providing both English and its corresponding professional Arabic translation for all text content.`,
      config: {
        systemInstruction: "You are an expert in creating professional and structured seminar presentations. Your output must be a well-organized series of exactly 10 slides with clear titles and concise bullet points, including an introduction, main points, and a conclusion. All text, including titles and bullet points, must be provided in both English and Arabic, strictly adhering to the provided JSON schema.",
        responseMimeType: "application/json",
        responseSchema: seminarSchema,
      },
    });

    const jsonText = response.text.trim();
    const seminarData = JSON.parse(jsonText) as Seminar;

    if (!seminarData || !seminarData.mainTitle || !seminarData.slides) {
        throw new Error("Invalid seminar structure received from API.");
    }

    return seminarData;
  } catch (error) {
    console.error("Error generating seminar:", error);
    throw new Error("Failed to generate seminar. Please check the topic or try again later.");
  }
};