import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import { prisma } from "./config/prisma.js";

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS."));
  },
}));
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({ message: "AURA Backend API is running!" });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "aura-backend" });
});

app.use("/api/auth", authRoutes);

app.get("/api/test-db", async (_req, res) => {
  try {
    const result = await prisma.$queryRaw`SELECT 1 AS connected`;

    res.json({
      success: true,
      message: "Database connection successful!",
      result,
    });
  } catch (error) {
    console.error("[DATABASE TEST FAILED]", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed.",
      error: error.message,
    });
  }
});

app.use((error, _req, res, _next) => {
  console.error("========== BACKEND ERROR ==========");
  console.error(error);
  console.error("Error code:", error.code);
  console.error("Error message:", error.message);
  console.error("===================================");

  const status = error.status || 500;

  res.status(status).json({
    message: status === 500
      ? "An unexpected server error occurred."
      : error.message,
  });
});

export default app;
