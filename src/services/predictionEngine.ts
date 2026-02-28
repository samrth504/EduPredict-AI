import { GoogleGenAI, Type } from "@google/genai";
import { StudentData, PredictionResult } from "../types";

/**
 * Prediction Engine for EduPredict AI
 * 
 * This module handles the interaction with the Gemini AI model to predict
 * student performance based on various academic and behavioral metrics.
 * 
 * The logic relies on Gemini's ability to synthesize multiple factors:
 * - Quantitative data (GPA, hours, attendance)
 * - Qualitative correlations (sleep vs. focus, attendance vs. engagement)
 * 
 * The model is instructed to return a structured JSON response for consistent UI rendering.
 */

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function predictPerformance(data: StudentData): Promise<PredictionResult> {
  // Constructing a detailed prompt that provides context to the AI
  // about the typical correlations in educational data.
  const prompt = `
    As an expert educational data analyst, predict student academic performance based on:
    - Hours Studied per Week: ${data.hoursStudied} (Directly correlates with material mastery)
    - Attendance Rate: ${data.attendanceRate}% (Indicator of engagement and participation)
    - Assignments Completed: ${data.assignmentsCompleted}% (Measure of consistency and practice)
    - Average Sleep Hours per Night: ${data.sleepHours} (Critical for cognitive function and retention)
    - Previous GPA: ${data.previousGpa} (on a 0-10 scale, baseline of historical academic capability)

    Provide a detailed prediction including:
    1. Predicted Final Grade (A-F scale)
    2. Probability of Passing (0-100%)
    3. Risk Level (Low, Medium, or High)
    4. Key factors influencing this specific student's performance
    5. A concise explanation of the reasoning.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictedGrade: { type: Type.STRING },
            probabilityOfPassing: { type: Type.NUMBER },
            riskLevel: { type: Type.STRING },
            keyFactors: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            explanation: { type: Type.STRING }
          },
          required: ["predictedGrade", "probabilityOfPassing", "riskLevel", "keyFactors", "explanation"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    
    // Ensure riskLevel is one of the allowed values
    if (!['Low', 'Medium', 'High'].includes(result.riskLevel)) {
      result.riskLevel = result.probabilityOfPassing > 80 ? 'Low' : result.probabilityOfPassing > 50 ? 'Medium' : 'High';
    }

    return result as PredictionResult;
  } catch (error) {
    console.error("Prediction failed:", error);
    throw new Error("Failed to generate prediction. Please try again.");
  }
}
