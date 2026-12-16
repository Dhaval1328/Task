import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import { Opportunity } from "./models/Opportunity.js";
import { ImpactMetric } from "./models/ImpactMetric.js";

const SAMPLE_OPPORTUNITIES = [
  {
    title: "Field Climate Program Coordinator",
    organization: "GreenEarth Alliance",
    category: "Climate & Environment",
    location: "Remote / Nairobi, Kenya",
    type: "Full-time",
    description:
      "Coordinate community reforestation partnerships, track carbon resilience milestones, and support regional NGO leads.",
  },
  {
    title: "Digital Literacy Curriculum Fellow",
    organization: "EduSpark Foundation",
    category: "Education",
    location: "Hybrid / Bengaluru, India",
    type: "Fellowship",
    description:
      "Design open-access STEM and digital literacy modules for rural secondary schools and train local educators.",
  },
  {
    title: "Mobile Clinic Operations Volunteer",
    organization: "MedReach Global",
    category: "Healthcare",
    location: "On-site / Manila, Philippines",
    type: "Volunteer",
    description:
      "Assist medical outreach teams with patient intake, cold-chain inventory tracking, and community health workshops.",
  },
  {
    title: "Legal Advocacy & Policy Analyst",
    organization: "CivicBridge",
    category: "Human Rights",
    location: "Remote / Global",
    type: "Part-time",
    description:
      "Research civic access legislation, draft policy briefs, and support grassroots human rights coalitions.",
  },
  {
    title: "Emergency Logistics & Rapid Response Lead",
    organization: "ShelterHope",
    category: "Disaster Relief",
    location: "On-site / Regional Hubs",
    type: "Full-time",
    description:
      "Manage emergency shelter kits, supply-chain routing, and rapid volunteer deployment during climate crises.",
  },
  {
    title: "Full-Stack Open Data Engineer",
    organization: "OpenHorizon",
    category: "Tech for Good",
    location: "Remote / Global",
    type: "Volunteer",
    description:
      "Build accessible public dashboards that help humanitarian agencies map clean-water and food security gaps.",
  },
];

async function seedDatabase() {
  const connected = await connectDB();
  if (!connected) {
    console.error(
      "[Seed] Cannot seed without a valid MongoDB Atlas connection.",
    );
    process.exit(1);
  }

  await Opportunity.deleteMany({});
  await Opportunity.insertMany(SAMPLE_OPPORTUNITIES);

  await ImpactMetric.deleteMany({});
  await ImpactMetric.create({
    ngosJoined: 420,
    jobsPosted: 1850,
    volunteersPlaced: 12400,
  });

  console.log("[Seed] Seeded sample NGO opportunities and impact metrics.");
  await mongoose.disconnect();
}
seedDatabase().catch((err) => {
  console.error("[Seed] Failed:", err);
  process.exit(1);
});
