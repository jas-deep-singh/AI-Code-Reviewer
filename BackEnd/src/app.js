import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

import aiResponseRouter from "./routes/ai.routes.js";
app.use("/ai", aiResponseRouter);

export default app;