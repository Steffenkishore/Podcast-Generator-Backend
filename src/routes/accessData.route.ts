import { Router } from "express";
import { accessData } from "../controllers/accessData.controller";

const route = Router();

route.post("/send", accessData);

export default route