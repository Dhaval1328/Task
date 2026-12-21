import express from 'express';
import mongoose from 'mongoose';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';

const router = express.Router();

const CAUSES = [
  'Climate & Environment',
  'Education',
  'Healthcare',
  'Human Rights',
  'Disaster Relief',
  'Tech for Good',
];

const JOB_TYPES = ['Full-time', 'Part-time', 'Volunteer', 'Fellowship', 'Internship'];

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseListParam(raw) {
  if (!raw) return [];
  return String(raw)
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item && item !== 'All');
}

/**
 * GET /api/jobs
 * List, filter (q, cause, city, jobType), sort, and paginate active jobs.
 */
router.get('/', async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
      });
    }

    const { q = '', cause = '', city = '', jobType = '', sort = 'newest' } = req.query;
    const page = Math.max(1, Number.parseInt(String(req.query.page || '1'), 10) || 1);
    const limit = Math.min(
      50,
      Math.max(1, Number.parseInt(String(req.query.limit || '6'), 10) || 6)
    );

    const filter = { isActive: true };

    const causes = parseListParam(cause);
    if (causes.length === 1) {
      filter.cause = causes[0];
    } else if (causes.length > 1) {
      filter.cause = { $in: causes };
    }

    const cities = parseListParam(city);
    if (cities.length === 1) {
      filter.city = new RegExp(`^${escapeRegex(cities[0])}$`, 'i');
    } else if (cities.length > 1) {
      filter.city = {
        $in: cities.map((c) => new RegExp(`^${escapeRegex(c)}$`, 'i')),
      };
    }

    const jobTypes = parseListParam(jobType);
    if (jobTypes.length === 1) {
      filter.jobType = jobTypes[0];
    } else if (jobTypes.length > 1) {
      filter.jobType = { $in: jobTypes };
    }

    const trimmedQuery = String(q).trim();
    if (trimmedQuery) {
      const regex = new RegExp(escapeRegex(trimmedQuery), 'i');
      filter.$or = [
        { title: regex },
        { organization: regex },
        { city: regex },
        { location: regex },
        { cause: regex },
        { summary: regex },
        { description: regex },
      ];
    }

    const sortMap = {
      newest: { createdAt: -1, _id: -1 },
      oldest: { createdAt: 1, _id: 1 },
      title: { title: 1, _id: 1 },
    };
    const sortOrder = sortMap[String(sort)] || sortMap.newest;

    const [total, distinctCities] = await Promise.all([
      Job.countDocuments(filter),
      Job.distinct('city', { isActive: true }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));
    const safePage = Math.min(page, totalPages);
    const skip = (safePage - 1) * limit;

    const jobs = await Job.find(filter)
      .sort(sortOrder)
      .skip(skip)
      .limit(limit)
      .lean();

    const sortedCities = distinctCities
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b));

    return res.json({
      jobs,
      pagination: {
        page: safePage,
        limit,
        total,
        totalPages,
        hasPrev: safePage > 1,
        hasNext: safePage < totalPages,
      },
      filters: {
        causes: CAUSES,
        cities: sortedCities,
        jobTypes: JOB_TYPES,
      },
    });
  } catch (error) {
    return next(error);
  }
});

/**
 * GET /api/jobs/:id
 * Fetch full details for a single job posting.
 */
router.get('/:id', async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
      });
    }

    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid job ID format.' });
    }

    const job = await Job.findById(id).lean();
    if (!job) {
      return res.status(404).json({ message: 'Job posting not found.' });
    }

    return res.json({ job });
  } catch (error) {
    return next(error);
  }
});

/**
 * POST /api/jobs
 * Create a new NGO job posting in MongoDB.
 */
router.post('/', async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
      });
    }

    const created = await Job.create(req.body);
    return res.status(201).json({ job: created });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
});

/**
 * POST /api/jobs/:id/apply
 * Submit an application for a specific job posting.
 */
router.post('/:id/apply', async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
      });
    }

    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid job ID format.' });
    }

    const job = await Job.findById(id).lean();
    if (!job) {
      return res.status(404).json({ message: 'Job posting not found.' });
    }

    const fullName = String(req.body?.fullName || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const phone = String(req.body?.phone || '').trim();
    const portfolioUrl = String(req.body?.portfolioUrl || '').trim();
    const coverNote = String(req.body?.coverNote || '').trim();

    if (!fullName || !email || !coverNote) {
      return res.status(400).json({
        message: 'Full name, email, and cover note are required.',
      });
    }

    const existing = await Application.findOne({ job: id, email }).lean();
    if (existing) {
      return res.status(409).json({
        message: 'You have already submitted an application for this role with this email.',
      });
    }

    const application = await Application.create({
      job: id,
      fullName,
      email,
      phone,
      portfolioUrl,
      coverNote,
    });

    return res.status(201).json({
      message: `Your application for ${job.title} at ${job.organization} has been submitted.`,
      applicationId: application._id,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
});

export default router;
