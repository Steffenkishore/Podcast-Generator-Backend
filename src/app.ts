import express from "express";
import type { Application } from "express";
import cors from "cors";
import dataRoutes from "./routes/accessData.route"
import errorHandler from "./middlewares/errorHandler.middleware";

const app: Application = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/data",dataRoutes);

app.use(errorHandler);

export default app;