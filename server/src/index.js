import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import apiRoutes from "./routes/api.js";
import jobRoutes from "./routes/jobs.js";

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    name: "HireNGO API",
    status: "running",
    endpoints: [
      "/api/health",
      "/api/metrics",
      "/api/jobs",
      "/api/jobs/:id",
      "/api/jobs/:id/apply",
      "/api/opportunities",
      "/api/newsletter",
    ],
  });
});

app.use("/api/jobs", jobRoutes);
app.use("/api", apiRoutes);

// Global error handler...

app.use((err, _req, res, _next) => {
  console.error("[API Error]", err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error",
  });
});

async function startServer() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[Server] HireNGO API listening on http://localhost:${PORT}`);
  });
}

startServer();
