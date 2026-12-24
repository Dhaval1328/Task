import express from "express";
import mongoose from "mongoose";
import { Job } from "../models/Job.js";
import { ImpactMetric } from "../models/ImpactMetric.js";
import { Subscriber } from "../models/Subscriber.js";

const router = express.Router();

const DEFAULT_METRICS = {
  ngosJoined: 420,
  jobsPosted: 1850,
  volunteersPlaced: 12400,
};

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

/**
 * GET /api/health
 * Basic health check including database connection status.
 */
router.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "hirengo-api",
    database: isDbConnected() ? "connected" : "disconnected",
  });
});

/**
 * GET /api/metrics
 * Returns key impact counters (NGOs joined, jobs posted, volunteers placed).
 */
router.get("/metrics", async (_req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.json({ metrics: DEFAULT_METRICS, source: "default" });
    }

    const doc = await ImpactMetric.findOne().sort({ updatedAt: -1 }).lean();
    const metrics = doc
      ? {
          ngosJoined: doc.ngosJoined,
          jobsPosted: doc.jobsPosted,
          volunteersPlaced: doc.volunteersPlaced,
        }
      : DEFAULT_METRICS;

    return res.json({ metrics, source: doc ? "database" : "default" });
  } catch (error) {
    return next(error);
  }
});

/**
 * GET /api/opportunities
 * Backward-compatible alias querying the Job collection.
 */
router.get("/opportunities", async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        message:
          "Database is not connected. Configure MONGODB_URI in server/.env.",
      });
    }

    const { q = "", category = "" } = req.query;
    const filter = { isActive: true };

    if (category && category !== "All") {
      filter.cause = String(category);
    }

    const trimmedQuery = String(q).trim();
    if (trimmedQuery) {
      const escaped = trimmedQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [
        { title: regex },
        { organization: regex },
        { city: regex },
        { location: regex },
        { summary: regex },
        { description: regex },
        { cause: regex },          
      ];
    }

    const jobs = await Job.find(filter)
      .sort({ createdAt: -1 })
      .limit(24)
      .lean();
    const opportunities = jobs.map((job) => ({
      ...job,
      category: job.cause,
      type: job.jobType,
    }));

    return res.json({ opportunities, source: "database" });
  } catch (error) {
    return next(error);
  }
});

/**
 * POST /api/newsletter
 * Stores a subscriber email in MongoDB Atlas.
 */
router.post("/newsletter", async (req, res, next) => {
  try {
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();
    const emailPattern = /^\S+@\S+\.\S+$/;

    if (!email || !emailPattern.test(email)) {
      return res
        .status(400)
        .json({ message: "Please enter a valid email address." });
    }

    if (!isDbConnected()) {
      return res.status(201).json({
        message:
          "Subscribed! (Connect MongoDB Atlas in server/.env to persist subscribers.)",
        persisted: false,
      });
    }

    const existing = await Subscriber.findOne({ email }).lean();
    if (existing) {
      return res.status(200).json({
        message: "You are already subscribed to HireNGO updates.",
        persisted: true,
      });
    }

    await Subscriber.create({ email });
    return res.status(201).json({
      message: "Thank you for subscribing to the HireNGO impact digest.",
      persisted: true,
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
