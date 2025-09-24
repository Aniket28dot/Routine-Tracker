
import { GoogleGenAI, Type } from "@google/genai";
import type { Routine, CompletionLog, AISuggestion } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getRoutineSuggestions(routine: Routine, completionLog: CompletionLog): Promise<AISuggestion> {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const thirtyDaysAgoStr = thirtyDaysAgo.toISOString().split('T')[0];

  const relevantLog: CompletionLog = {};
  for(const taskId in completionLog) {
      if(routine.tasks.some(t => t.id === taskId)) {
        relevantLog[taskId] = (completionLog[taskId] || []).filter(date => date >= thirtyDaysAgoStr);
      }
  }

  const prompt = `
    You are a friendly and encouraging productivity coach. Your goal is to help a user build and maintain a positive daily routine.
    Analyze the user's routine and their completion history for the last 30 days.

    Current Routine: ${JSON.stringify(routine)}
    Completion Log (last 30 days): ${JSON.stringify(relevantLog)}

    Your task is to provide one concrete, actionable suggestion.
    - If the user is struggling with consistency on one or more tasks, provide a gentle suggestion to make it easier. For example, suggest breaking a task down, reducing its scope, or tying it to an existing habit.
    - If the user is very consistent (over 80% completion rate on most tasks), praise them and suggest a new, related task they could add to their routine to challenge themselves.
    - If the routine is empty or has very few tasks, suggest 1-2 foundational habits to start with (e.g., 'Drink a glass of water after waking up').

    Provide your response in the specified JSON format. The analysis should be a brief, one-sentence summary of their performance. The suggestion should be encouraging and specific.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: {
              type: Type.STRING,
              description: "A brief, one-sentence analysis of the user's consistency."
            },
            suggestion_title: {
              type: Type.STRING,
              description: "A catchy, encouraging title for the suggestion."
            },
            suggestion_details: {
              type: Type.STRING,
              description: "A few sentences explaining the suggestion and its benefits in a friendly tone."
            }
          },
          required: ["analysis", "suggestion_title", "suggestion_details"],
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Basic validation
    if (parsedJson.analysis && parsedJson.suggestion_title && parsedJson.suggestion_details) {
        return parsedJson as AISuggestion;
    } else {
        throw new Error("AI response is missing required fields.");
    }

  } catch (error) {
    console.error("Error fetching suggestions from Gemini API:", error);
    throw new Error("Failed to get suggestions from AI coach. Please try again later.");
  }
}
