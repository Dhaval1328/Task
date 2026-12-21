import mongoose from 'mongoose';

const organizationInfoSchema = new mongoose.Schema(
  {
    about: {
      type: String,
      required: true,
      trim: true,
    },
    website: {
      type: String,
      trim: true,
      default: '',
    },
    size: {
      type: String,
      trim: true,
      default: '50-150 staff',
    },
    founded: {
      type: String,
      trim: true,
      default: '',
    },
    headquarters: {
      type: String,
      trim: true,
      default: '',
    },
    verified: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    organization: {
      type: String,
      required: true,
      trim: true,
    },
    organizationInfo: {
      type: organizationInfoSchema,
      required: true,
    },
    cause: {
      type: String,
      required: true,
      trim: true,
      enum: [
        'Climate & Environment',
        'Education',
        'Healthcare',
        'Human Rights',
        'Disaster Relief',
        'Tech for Good',
      ],
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    jobType: {
      type: String,
      required: true,
      enum: ['Full-time', 'Part-time', 'Volunteer', 'Fellowship', 'Internship'],
    },
    workMode: {
      type: String,
      enum: ['Remote', 'Hybrid', 'On-site'],
      default: 'On-site',
    },
    compensation: {
      type: String,
      trim: true,
      default: 'Competitive / Stipend',
    },
    experienceLevel: {
      type: String,
      trim: true,
      default: 'Mid-level',
    },
    summary: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    responsibilities: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one responsibility is required.',
      },
    },
    qualifications: {
      type: [String],
      default: [],
    },
    benefits: {
      type: [String],
      default: [],
    },
    applicationEmail: {
      type: String,
      trim: true,
      default: '',
    },
    applicationUrl: {
      type: String,
      trim: true,
      default: '',
    },
    deadline: {
      type: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

jobSchema.index({ cause: 1, city: 1, jobType: 1, isActive: 1 });
jobSchema.index({ createdAt: -1 });

export const Job = mongoose.model('Job', jobSchema);
