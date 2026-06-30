import type { Request, Response, NextFunction } from "express";
import { generatePodcast } from "../services/podcast.service";
import { callMurfAI } from "../services/murf.service";

export const accessData = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({
        error: "Topic can't be empty",
      });
    }

    const script = await generatePodcast(topic);
    const audioUrl = await callMurfAI(script);

    res.status(200).json({
      success: true,
      script,
      audioUrl,
    });
  } catch (err) {
    next(err);
  }
};