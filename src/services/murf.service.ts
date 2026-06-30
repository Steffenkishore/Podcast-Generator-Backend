import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const callMurfAI = async (script: string) => {
    const data = {
      text: script,
      voiceId: "Natalie",
      locale: "en-US",
    };

    try {
        const response = await axios.post(
          "https://api.murf.ai/v1/speech/generate",
          data,
          {
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
              "api-key": process.env.MURF_API_KEY,
            },
          },
        );
        
        return (response.data.audioFile)
    } catch (error) {
        if (axios.isAxiosError(error)) {
          console.log(error.response?.status);
          console.log(error.response?.data);
        }

        throw error;
    }

}
