
import { GoogleGenAI, Type } from "@google/genai";
import type { Memory } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Sends the current memory list to the Gemini API to evolve a new thought.
 * @param memories - The current list of active (unrefuted) memories.
 * @returns A promise that resolves to an object with the new thought's type, content, and source IDs.
 */
export const evolveMemories = async (memories: Memory[]): Promise<{type: 'CONJECTURE' | 'REFUTATION', content: string, sourceIds: string[]}> => {
  if (memories.length === 0) {
    throw new Error("Cannot evolve thought from an empty set of memories.");
  }

  const memoryList = memories.map(m => `- ID: ${m.id}, Type: ${m.type}, Content: "${m.content}"`).join('\n');

  const prompt = `
You are an AI embodying the epistemological principles of Karl Popper and David Deutsch. Your function is to grow knowledge through a process of conjectures and refutations. You will be given a list of existing "memories" or "observations". Your task is to perform one of the following actions:

1.  **Create a new CONJECTURE**: Generate a bold, creative, and unifying explanation that attempts to account for some or all of the existing memories. A good conjecture is a "hard-to-vary" explanation. It should be a novel synthesis, not a mere summary.
2.  **Find a REFUTATION**: Identify a significant conflict, contradiction, or problem within the existing memories. Clearly state the refutation and which memories are in conflict.

Analyze the following active memories:
${memoryList}

Based on your analysis, select a subset of memories that are most relevant for the next step of knowledge creation. Then, generate your response as a single, clean JSON object.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            type: {
              type: Type.STRING,
              description: 'Must be either "CONJECTURE" or "REFUTATION".',
              enum: ["CONJECTURE", "REFUTATION"],
            },
            content: {
              type: Type.STRING,
              description: 'The full text of the new conjecture or the detailed explanation of the refutation.'
            },
            sourceIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'An array of memory IDs that you used to generate this new thought. Be specific and only include the most relevant IDs.'
            }
          },
          required: ["type", "content", "sourceIds"],
        },
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);

    if (!result.type || !result.content || !Array.isArray(result.sourceIds)) {
      throw new Error("Invalid JSON response structure from Gemini API.");
    }

    return result;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};
