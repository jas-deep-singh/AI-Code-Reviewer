import { Router } from "express";
import { aiResponseGenerator } from "../controllers/ai.controllers.js";

const router = Router();

router.route("/get-response").post(aiResponseGenerator);

export default router;