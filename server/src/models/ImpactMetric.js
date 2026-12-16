import mongoose from 'mongoose';

const impactMetricSchema = new mongoose.Schema(
  {
    ngosJoined: {
      type: Number,
      required: true,
      default: 420,
    },
    jobsPosted: {
      type: Number,
      required: true,
      default: 1850,
    },
    volunteersPlaced: {
      type: Number,
      required: true,
      default: 12400,
    },
  },
  { timestamps: true }
);

export const ImpactMetric = mongoose.model('ImpactMetric', impactMetricSchema);
