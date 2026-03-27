import { GoogleGenerativeAI } from "@google/generative-ai";

async function listModels() {
  const apiKey = process.env.VITE_GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_gemini_api_key") {
    console.error("Error: No valid API key found in VITE_GEMINI_API_KEY environment variable.");
    return;
  }

  console.log("Using API key:", apiKey.substring(0, 10) + "...");
  const genAI = new GoogleGenerativeAI(apiKey);

  try {
    const result = await genAI.listModels();
    console.log("\nAvailable Models:");
    result.models.forEach((model) => {
      console.log(`- ${model.name} (${model.displayName})`);
      console.log(`  Supported methods: ${model.supportedGenerationMethods.join(", ")}`);
    });
  } catch (error) {
    console.error("\nFailed to list models:", error.message || error);
  }
}

listModels();
