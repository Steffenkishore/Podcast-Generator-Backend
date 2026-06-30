import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { podcastPromptForText } from "../prompts/podcastText.prompt";
import dotenv from "dotenv";

dotenv.config();

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash",
  temperature: 0.8,
  apiKey: process.env.GEMINI_API_KEY,
});

console.log(process.env.GEMINI_API_KEY);

export const generatePodcast = async (topic: string): Promise<string> => {
  try {
    const prompt = PromptTemplate.fromTemplate(podcastPromptForText);

    const chain = prompt.pipe(model).pipe(new StringOutputParser());

    const result = await chain.invoke({
      topic,
    });

    return result;
  } catch (err: any) {
    console.error("Gemini Error:", err);

    // Quota / Rate limit exceeded
    if (
      err.status === 429 ||
      err.code === 429 ||
      err.response?.status === 429
    ) {
      throw {
        status: 429,
        message: "FREE_CREDITS_EXHAUSTED",
      };
    }

    throw err;
  }
};