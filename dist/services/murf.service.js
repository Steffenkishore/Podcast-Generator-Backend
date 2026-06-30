"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.callMurfAI = void 0;
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const callMurfAI = async (script) => {
    const data = {
        text: script,
        voiceId: "Natalie",
        locale: "en-US",
    };
    try {
        const response = await axios_1.default.post("https://api.murf.ai/v1/speech/generate", data, {
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
                "api-key": process.env.MURF_API_KEY,
            },
        });
        return (response.data.audioFile);
    }
    catch (error) {
        if (axios_1.default.isAxiosError(error)) {
            console.log(error.response?.status);
            console.log(error.response?.data);
        }
        throw error;
    }
};
exports.callMurfAI = callMurfAI;
