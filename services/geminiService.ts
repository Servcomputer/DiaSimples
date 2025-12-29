
import { GoogleGenAI, Type } from "@google/genai";
import { Task, MotivationalResponse } from "../types";

export const fetchMotivationalMessage = async (tasks: Task[]): Promise<MotivationalResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
  const taskList = tasks.map(t => t.text).join(", ");
  
  const prompt = `O usuário concluiu todas as suas tarefas de hoje: [${taskList}]. 
  Gere uma mensagem motivacional curta, vibrante e inspiradora em Português do Brasil.
  Retorne no formato JSON com um campo 'message' (a frase) e um campo 'emoji' (um emoji relacionado).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            message: { type: Type.STRING },
            emoji: { type: Type.STRING },
          },
          required: ["message", "emoji"],
        },
      },
    });

    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr) as MotivationalResponse;
  } catch (error) {
    console.error("Erro ao buscar motivação:", error);
    return {
      message: "Você é incrível! Todas as tarefas concluídas. Aproveite o seu descanso!",
      emoji: "🎉"
    };
  }
};
