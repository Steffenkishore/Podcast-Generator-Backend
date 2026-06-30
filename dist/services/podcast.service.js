"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePodcast = void 0;
const google_genai_1 = require("@langchain/google-genai");
const prompts_1 = require("@langchain/core/prompts");
const output_parsers_1 = require("@langchain/core/output_parsers");
const podcastText_prompt_1 = require("../prompts/podcastText.prompt");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const model = new google_genai_1.ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
    temperature: 0.8,
    apiKey: process.env.GEMINI_API_KEY,
});
console.log(process.env.GEMINI_API_KEY);
const generatePodcast = async (topic) => {
    try {
        const prompt = prompts_1.PromptTemplate.fromTemplate(podcastText_prompt_1.podcastPromptForText);
        const chain = prompt.pipe(model).pipe(new output_parsers_1.StringOutputParser());
        const result = await chain.invoke({
            topic,
        });
        return result;
    }
    catch (err) {
        console.error("Gemini Error:", err);
        // Quota / Rate limit exceeded
        if (err.status === 429 ||
            err.code === 429 ||
            err.response?.status === 429) {
            throw {
                status: 429,
                message: "FREE_CREDITS_EXHAUSTED",
            };
        }
        throw err;
    }
};
exports.generatePodcast = generatePodcast;
