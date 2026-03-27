import { GoogleGenerativeAI } from "@google/generative-ai";
import { Question } from "@/data/questionBank";


export const generateMCQs = async (
  text: string,
  count: number = 5,
  difficulty: "Easy" | "Medium" | "Hard" = "Medium",
  fileData?: { data: string; mimeType: string }
): Promise<Question[]> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_gemini_api_key" || apiKey === "your_api_key") {
    throw new Error("Invalid Gemini API key. Please replace 'your_gemini_api_key' with a real API key from Google AI Studio in your .env file.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  
  // Primary model choice
  const modelName = "gemini-flash-latest";
  const model = genAI.getGenerativeModel({ model: modelName });

  const prompt = `
    Generate ${count} Multiple Choice Questions (MCQs) based on the ${fileData ? "provided document" : "following text"}.
    The difficulty level should be ${difficulty}.
    
    ${fileData ? "" : `Text: "${text}"`}
    
    Output the response strictly as a JSON array of objects following this structure:
    {
      "id": number (starting from 1),
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": number (0-3 index of the correct option),
      "explanation": "string",
      "difficulty": "${difficulty}",
      "topic": "string (extract a relevant topic from the text/document)",
      "subject": "string (extract a relevant subject from the text/document)"
    }
    
    Ensure the JSON is valid and contains no other text or formatting besides the JSON array.
  `;

  try {
    const promptPart = { text: prompt };
    const requestParts = fileData ? [{ inlineData: fileData }, promptPart] : [promptPart];
    
    const result = await model.generateContent(requestParts);
    const response = await result.response;
    const jsonString = response.text().replace(/```json|```/g, "").trim();
    const questions: Question[] = JSON.parse(jsonString);
    return questions;
  } catch (error: any) {
    console.error("Error generating MCQs (Full):", error);
    
    let userErrorMessage = "Failed to generate MCQs.";
    
    if (error.message?.includes("404") || error.message?.includes("not found")) {
      userErrorMessage = `Model '${modelName}' not found. Your API key might not have access to this model yet, or it's restricted in your region. Please verify your key at aistudio.google.com.`;
    } else if (error.message?.includes("403") || error.message?.includes("permission")) {
      userErrorMessage = "API key permission denied. Please check your Google AI Studio project settings.";
    } else if (error.message?.includes("429") || error.message?.includes("quota")) {
      userErrorMessage = "API quota exceeded. Please try again in a minute.";
    }

    throw new Error(userErrorMessage + " (Original error: " + error.message + ")");
  }
};
