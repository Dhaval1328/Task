import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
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
    category: {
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
    location: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      required: true,
      enum: ['Full-time', 'Part-time', 'Volunteer', 'Fellowship'],
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

export const Opportunity = mongoose.model('Opportunity', opportunitySchema);
