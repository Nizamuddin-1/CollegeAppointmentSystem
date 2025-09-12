import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { db } from "./config/database.js";
import professorRoute from "./Routes/professorRoute.js";
import studentRoute from "./Routes/studentRoute.js";

dotenv.config();

const app = express();

// middlewares
app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

// routes
app.use("/api/v1/students", studentRoute);
app.use("/api/v1/professors", professorRoute);

// connect db (important: do not start server here)
db();

export default app;
