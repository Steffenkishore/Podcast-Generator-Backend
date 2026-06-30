"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.accessData = void 0;
const podcast_service_1 = require("../services/podcast.service");
const murf_service_1 = require("../services/murf.service");
const accessData = async (req, res, next) => {
    try {
        const { topic } = req.body;
        if (!topic) {
            return res.status(400).json({
                error: "Topic can't be empty",
            });
        }
        const script = await (0, podcast_service_1.generatePodcast)(topic);
        const audioUrl = await (0, murf_service_1.callMurfAI)(script);
        res.status(200).json({
            success: true,
            script,
            audioUrl,
        });
    }
    catch (err) {
        next(err);
    }
};
exports.accessData = accessData;
