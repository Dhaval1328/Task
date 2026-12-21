import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { Job } from './models/Job.js';
import { ImpactMetric } from './models/ImpactMetric.js';

const SAMPLE_JOBS = [
  {
    title: 'Field Climate Program Coordinator',
    organization: 'GreenEarth Alliance',
    organizationInfo: {
      about:
        'GreenEarth Alliance partners with rural cooperatives across East Africa and South Asia to restore degraded watersheds and expand community-owned agroforestry.',
      website: 'https://greenearthalliance.org',
      size: '85-150 staff',
      founded: '2014',
      headquarters: 'Nairobi, Kenya',
      verified: true,
    },
    cause: 'Climate & Environment',
    city: 'Nairobi',
    location: 'Nairobi, Kenya (Hybrid)',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    compensation: '$42,000 - $50,000 / year',
    experienceLevel: 'Mid-level (3+ yrs)',
    summary:
      'Coordinate community reforestation partnerships, track carbon resilience milestones, and support regional NGO leads.',
    description:
      'As Field Climate Program Coordinator, you will serve as the operational bridge between local forestry cooperatives, agronomic researchers, and donor impact teams across three East African basins.',
    responsibilities: [
      'Coordinate planting schedules, nursery supply chains, and survival-rate audits with 18 community partner hubs.',
      'Track quarterly ecological and livelihood KPIs and prepare clear impact reports for institutional grant partners.',
      'Facilitate capacity-building workshops on drought-resilient agroforestry techniques for local field officers.',
      'Ensure safeguarding, land-tenure transparency, and community consent protocols are upheld across every project site.',
    ],
    qualifications: [
      '3+ years coordinating environmental, agricultural, or community development programs.',
      'Strong spreadsheet, GIS mapping basics, and stakeholder facilitation skills.',
      'Fluency in English; Swahili is a strong advantage.',
    ],
    benefits: [
      'Comprehensive health insurance & field travel stipend',
      '25 days annual paid leave + climate-wellness days',
      'Annual professional learning budget ($1,200)',
    ],
    applicationEmail: 'careers@greenearthalliance.org',
    deadline: new Date('2027-02-28'),
  },
  {
    title: 'Digital Literacy Curriculum Fellow',
    organization: 'EduSpark Foundation',
    organizationInfo: {
      about:
        'EduSpark Foundation equips under-resourced government schools with offline-first STEM labs, open-access curricula, and localized teacher mentorship.',
      website: 'https://eduspark.org',
      size: '40-80 staff',
      founded: '2017',
      headquarters: 'Bengaluru, India',
      verified: true,
    },
    cause: 'Education',
    city: 'Bengaluru',
    location: 'Bengaluru, India (Hybrid)',
    jobType: 'Fellowship',
    workMode: 'Hybrid',
    compensation: 'INR 55,000 / month stipend',
    experienceLevel: 'Early-career (1-3 yrs)',
    summary:
      'Design open-access STEM and digital literacy modules for rural secondary schools and train local educators.',
    description:
      'Join a 12-month fellowship creating bilingual, low-bandwidth digital literacy modules tailored for grade 6-10 students and mentoring 120+ public school teachers.',
    responsibilities: [
      'Author interactive, offline-friendly curriculum guides covering foundational computing, online safety, and problem solving.',
      'Run monthly teacher training cohorts in Karnataka and Tamil Nadu partner districts.',
      'Collect classroom feedback and iterate on lesson plans using formative student assessments.',
      'Collaborate with open-source illustrators and translators to release all materials under Creative Commons.',
    ],
    qualifications: [
      'Experience in instructional design, K-12 teaching, or community education.',
      'Ability to simplify technical concepts for first-time computer learners.',
      'Willingness to travel 25% of the month to partner school districts.',
    ],
    benefits: [
      'Monthly living stipend + district travel reimbursement',
      'Mentorship from senior curriculum architects',
      'Certificate & placement support post-fellowship',
    ],
    applicationEmail: 'fellowships@eduspark.org',
    deadline: new Date('2027-02-15'),
  },
  {
    title: 'Mobile Clinic Operations Volunteer',
    organization: 'MedReach Global',
    organizationInfo: {
      about:
        'MedReach Global deploys solar-powered mobile primary care units to coastal and island communities facing seasonal healthcare access gaps.',
      website: 'https://medreachglobal.org',
      size: '150-300 staff & volunteers',
      founded: '2011',
      headquarters: 'Manila, Philippines',
      verified: true,
    },
    cause: 'Healthcare',
    city: 'Manila',
    location: 'Manila, Philippines (On-site)',
    jobType: 'Volunteer',
    workMode: 'On-site',
    compensation: 'Housing + Meals + Local Transit',
    experienceLevel: 'Open to all',
    summary:
      'Assist medical outreach teams with patient intake, cold-chain inventory tracking, and community health workshops.',
    description:
      'Support weekly mobile clinic deployments across peri-urban and coastal barangays alongside nurses, pharmacists, and community health workers.',
    responsibilities: [
      'Manage patient registration queues with empathy and strict privacy standards.',
      'Log vaccine and essential medicine stock levels before and after each clinic rotation.',
      'Coordinate community health literacy sessions on maternal nutrition and clean water.',
      'Help maintain portable diagnostic kits and solar power battery packs.',
    ],
    qualifications: [
      'Minimum 8-week availability for on-site outreach rotations.',
      'Strong organizational skills and comfort working in dynamic field clinics.',
      'Tagalog or public health background is helpful but not mandatory.',
    ],
    benefits: [
      'Shared volunteer housing and daily field meals',
      'First-aid & humanitarian logistics certification',
      'Verified service hours letter',
    ],
    applicationEmail: 'volunteer@medreachglobal.org',
    deadline: new Date('2027-03-10'),
  },
  {
    title: 'Legal Advocacy & Policy Analyst',
    organization: 'CivicBridge',
    organizationInfo: {
      about:
        'CivicBridge strengthens grassroots legal aid networks, defends digital rights, and supports transparent local governance across 22 countries.',
      website: 'https://civicbridge.org',
      size: '30-60 staff',
      founded: '2016',
      headquarters: 'London, UK',
      verified: true,
    },
    cause: 'Human Rights',
    city: 'London',
    location: 'London, UK (Remote-friendly)',
    jobType: 'Part-time',
    workMode: 'Remote',
    compensation: '£28 - £34 / hour (20 hrs/wk)',
    experienceLevel: 'Mid-level (2+ yrs)',
    summary:
      'Research civic access legislation, draft policy briefs, and support grassroots human rights coalitions.',
    description:
      'Provide rigorous comparative legal research for partner legal aid clinics working on freedom of information, migrant protections, and equitable public services.',
    responsibilities: [
      'Draft accessible policy briefs and legislative scorecards for regional civil-society coalitions.',
      'Monitor municipal and national regulatory changes affecting civic space and NGO registration.',
      'Coordinate quarterly strategy roundtables with pro-bono legal counsel.',
      'Maintain CivicBridge’s open-access repository of human rights case precedents.',
    ],
    qualifications: [
      'Degree or equivalent experience in public law, human rights, or public policy.',
      'Proven track record producing clear, citation-backed policy memos.',
      'Experience collaborating across remote, multicultural teams.',
    ],
    benefits: [
      'Flexible 20-hour remote schedule',
      'Pro-rata paid holiday & home-office allowance',
    ],
    applicationEmail: 'talent@civicbridge.org',
    deadline: new Date('2027-02-20'),
  },
  {
    title: 'Emergency Logistics & Rapid Response Lead',
    organization: 'ShelterHope',
    organizationInfo: {
      about:
        'ShelterHope maintains pre-positioned emergency shelter, solar lighting, and water filtration hubs to respond within 48 hours of floods and earthquakes.',
      website: 'https://shelterhope.org',
      size: '200+ staff',
      founded: '2009',
      headquarters: 'Jakarta, Indonesia',
      verified: true,
    },
    cause: 'Disaster Relief',
    city: 'Jakarta',
    location: 'Jakarta, Indonesia (On-site)',
    jobType: 'Full-time',
    workMode: 'On-site',
    compensation: '$48,000 - $56,000 / year',
    experienceLevel: 'Senior (5+ yrs)',
    summary:
      'Manage emergency shelter kits, supply-chain routing, and rapid volunteer deployment during climate crises.',
    description:
      'Lead warehouse readiness, customs clearance, and last-mile transport coordination for ShelterHope’s Southeast Asia rapid-response hub.',
    responsibilities: [
      'Oversee inventory readiness for 10,000+ modular emergency family shelter and hygiene kits.',
      'Direct rapid-deployment convoys in coordination with national disaster management agencies.',
      'Audit local freight vendors for ethical procurement and surge reliability.',
      'Train and brief incoming emergency logistics volunteers during active responses.',
    ],
    qualifications: [
      '5+ years in humanitarian supply chain, emergency logistics, or operations management.',
      'Experience with ERP/inventory tracking tools and crisis coordination.',
      'Calm decision-making under tight timelines.',
    ],
    benefits: [
      'Relocation support & comprehensive medical coverage',
      'Rest-and-recuperation leave after active deployments',
    ],
    applicationEmail: 'ops-hiring@shelterhope.org',
    deadline: new Date('2027-03-01'),
  },
  {
    title: 'Full-Stack Open Data Engineer',
    organization: 'OpenHorizon',
    organizationInfo: {
      about:
        'OpenHorizon builds open-source geospatial and resource-mapping software that helps humanitarian coalitions direct food, water, and clinic aid where gaps are sharpest.',
      website: 'https://openhorizon.dev',
      size: '25-45 staff & contributors',
      founded: '2019',
      headquarters: 'Remote / Global',
      verified: true,
    },
    cause: 'Tech for Good',
    city: 'Remote',
    location: 'Remote / Global',
    jobType: 'Volunteer',
    workMode: 'Remote',
    compensation: 'Pro-bono / Impact Credit',
    experienceLevel: 'Mid-level (2+ yrs)',
    summary:
      'Build accessible public dashboards that help humanitarian agencies map clean-water and food security gaps.',
    description:
      'Contribute 6-8 hours weekly to OpenHorizon’s open-source React and Node.js humanitarian data portal used by 60+ local relief organizations.',
    responsibilities: [
      'Develop WCAG-accessible map filters and lightweight data tables that load reliably on 3G connections.',
      'Build REST API endpoints in Node.js/Express and optimize MongoDB geospatial queries.',
      'Pair with NGO field analysts to translate real reporting pain points into clean UI workflows.',
      'Write unit tests and clear contributor documentation.',
    ],
    qualifications: [
      'Solid proficiency in React, JavaScript/TypeScript, and Node.js.',
      'Interest in open-source civic tech and low-bandwidth web performance.',
    ],
    benefits: [
      'Flexible async contribution schedule',
      'Public open-source portfolio attribution & mentorship',
    ],
    applicationEmail: 'maintainers@openhorizon.dev',
    deadline: new Date('2027-04-01'),
  },
  {
    title: 'Clean Water Infrastructure Engineer',
    organization: 'WaterFirst Aid',
    organizationInfo: {
      about:
        'WaterFirst Aid co-designs gravity-fed clean water systems and solar borehole pumps managed by elected village water committees.',
      website: 'https://waterfirstaid.org',
      size: '90-140 staff',
      founded: '2012',
      headquarters: 'New Delhi, India',
      verified: true,
    },
    cause: 'Climate & Environment',
    city: 'New Delhi',
    location: 'New Delhi, India (Hybrid)',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    compensation: 'INR 11 - 14 LPA',
    experienceLevel: 'Mid-level (3+ yrs)',
    summary:
      'Design solar-powered community water filtration systems and train village maintenance technicians.',
    description:
      'Lead technical site assessments, hydraulic modeling, and community handover training for clean-water projects serving 45,000 residents.',
    responsibilities: [
      'Conduct hydrogeological site surveys and design low-maintenance solar pumping installations.',
      'Supervise local civil contractors on quality assurance and water-potability testing.',
      'Establish spare-parts micro-funds and train local women-led water committees.',
    ],
    qualifications: [
      'B.Tech/B.E. in Civil, Environmental, or Mechanical Engineering.',
      '3+ years in WASH (Water, Sanitation, and Hygiene) or rural infrastructure.',
    ],
    benefits: [
      'Health & family insurance, field travel allowance',
      'Paid Sabbatical after 3 years of service',
    ],
    applicationEmail: 'jobs@waterfirstaid.org',
    deadline: new Date('2027-03-15'),
  },
  {
    title: 'Community Health Data Intern',
    organization: 'MedReach Global',
    organizationInfo: {
      about:
        'MedReach Global deploys solar-powered mobile primary care units to coastal and island communities facing seasonal healthcare access gaps.',
      website: 'https://medreachglobal.org',
      size: '150-300 staff & volunteers',
      founded: '2011',
      headquarters: 'Manila, Philippines',
      verified: true,
    },
    cause: 'Healthcare',
    city: 'Bengaluru',
    location: 'Bengaluru, India (Remote)',
    jobType: 'Internship',
    workMode: 'Remote',
    compensation: 'INR 20,000 / month',
    experienceLevel: 'Student / Entry-level',
    summary:
      'Clean anonymized clinic outreach metrics and build monthly epidemiological summary charts for health leads.',
    description:
      'Work closely with MedReach’s Monitoring & Evaluation team to turn anonymized mobile-clinic visit logs into actionable regional health insights.',
    responsibilities: [
      'Validate and clean weekly anonymized patient-volume spreadsheets.',
      'Create clear monthly dashboards tracking immunization and prenatal care reach.',
      'Document data-hygiene guidelines for field coordinators.',
    ],
    qualifications: [
      'Pursuing or recently completed degree in Public Health, Statistics, or Computer Science.',
      'Comfort with Excel/Google Sheets, SQL, or Python/R.',
    ],
    benefits: [
      'Paid 16-week remote internship',
      'Weekly 1:1 mentorship with M&E Lead',
    ],
    applicationEmail: 'internships@medreachglobal.org',
    deadline: new Date('2027-02-25'),
  },
  {
    title: 'Youth Coding & Robotics Mentor',
    organization: 'EduSpark Foundation',
    organizationInfo: {
      about:
        'EduSpark Foundation equips under-resourced government schools with offline-first STEM labs, open-access curricula, and localized teacher mentorship.',
      website: 'https://eduspark.org',
      size: '40-80 staff',
      founded: '2017',
      headquarters: 'Bengaluru, India',
      verified: true,
    },
    cause: 'Education',
    city: 'New Delhi',
    location: 'New Delhi, India (On-site)',
    jobType: 'Part-time',
    workMode: 'On-site',
    compensation: 'INR 30,000 / month',
    experienceLevel: 'Early-career (1+ yr)',
    summary:
      'Host after-school hands-on coding, Scratch, and micro-controller clubs across five community learning centers.',
    description:
      'Spark curiosity in underserved middle-school classrooms by leading energetic weekend and afternoon STEM clubs focused on real-world community problem solving.',
    responsibilities: [
      'Lead three 2-hour coding and electronics club sessions per week.',
      'Mentor student teams preparing prototypes for the annual Civic STEM Showcase.',
      'Maintain lab laptops, Raspberry Pi kits, and attendance records.',
    ],
    qualifications: [
      'Strong foundation in Python, Scratch, or basic electronics.',
      'Patience, warmth, and enthusiasm for youth mentorship.',
    ],
    benefits: [
      'Flexible afternoon/weekend hours',
      'Local transit pass & STEM kit budget',
    ],
    applicationEmail: 'mentors@eduspark.org',
    deadline: new Date('2027-03-05'),
  },
  {
    title: 'Biodiversity Field Researcher',
    organization: 'WildCare Trust',
    organizationInfo: {
      about:
        'WildCare Trust works alongside indigenous rangers to safeguard endangered wetland and cloud-forest wildlife corridors.',
      website: 'https://wildcaretrust.org',
      size: '60-110 staff',
      founded: '2013',
      headquarters: 'Lima, Peru',
      verified: true,
    },
    cause: 'Climate & Environment',
    city: 'Lima',
    location: 'Lima, Peru (Hybrid)',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    compensation: '$38,000 - $45,000 / year',
    experienceLevel: 'Mid-level (2-4 yrs)',
    summary:
      'Analyze camera-trap wildlife corridor data and co-author conservation plans with indigenous ranger teams.',
    description:
      'Combine acoustic monitoring, camera-trap classification, and participatory community mapping to protect threatened Andean-Amazonian biodiversity corridors.',
    responsibilities: [
      'Manage 80+ motion-activated camera traps and standardize species-sighting datasets.',
      'Co-design quarterly wildlife corridor monitoring patrols with indigenous community rangers.',
      'Publish open conservation briefs for regional environmental ministries.',
    ],
    qualifications: [
      'M.Sc. or equivalent field experience in Ecology, Conservation Biology, or Forestry.',
      'Spanish fluency and experience with R or QGIS.',
    ],
    benefits: [
      'Field gear stipend, health coverage, & publication support',
    ],
    applicationEmail: 'research@wildcaretrust.org',
    deadline: new Date('2027-03-20'),
  },
  {
    title: 'Digital Security Trainer for Journalists',
    organization: 'CivicBridge',
    organizationInfo: {
      about:
        'CivicBridge strengthens grassroots legal aid networks, defends digital rights, and supports transparent local governance across 22 countries.',
      website: 'https://civicbridge.org',
      size: '30-60 staff',
      founded: '2016',
      headquarters: 'London, UK',
      verified: true,
    },
    cause: 'Human Rights',
    city: 'Nairobi',
    location: 'Nairobi, Kenya (Hybrid)',
    jobType: 'Fellowship',
    workMode: 'Hybrid',
    compensation: '$3,200 / month stipend',
    experienceLevel: 'Mid-level (3+ yrs)',
    summary:
      'Train independent investigative newsrooms and human rights defenders on threat modeling and encrypted workflows.',
    description:
      'Conduct practical security audits and hands-on workshops helping local journalists and civic monitors protect sensitive sources and communications.',
    responsibilities: [
      'Deliver tailored digital hygiene, device hardening, and threat-modeling clinics.',
      'Create step-by-step operational security guides in accessible, jargon-free language.',
      'Provide rapid-response triage when partner newsrooms experience account compromise.',
    ],
    qualifications: [
      'Hands-on cybersecurity, sysadmin, or digital-safety training background.',
      'Deep empathy for non-technical civil-society practitioners.',
    ],
    benefits: [
      'Monthly stipend, hardware security keys, & travel support',
    ],
    applicationEmail: 'fellows@civicbridge.org',
    deadline: new Date('2027-03-12'),
  },
  {
    title: 'Crisis Communications & Fundraising Officer',
    organization: 'ShelterHope',
    organizationInfo: {
      about:
        'ShelterHope maintains pre-positioned emergency shelter, solar lighting, and water filtration hubs to respond within 48 hours of floods and earthquakes.',
      website: 'https://shelterhope.org',
      size: '200+ staff',
      founded: '2009',
      headquarters: 'Jakarta, Indonesia',
      verified: true,
    },
    cause: 'Disaster Relief',
    city: 'London',
    location: 'London, UK (Hybrid)',
    jobType: 'Full-time',
    workMode: 'Hybrid',
    compensation: '£44,000 - £52,000 / year',
    experienceLevel: 'Mid-level (3+ yrs)',
    summary:
      'Lead ethical field storytelling, emergency donor appeals, and institutional grant communications.',
    description:
      'Translate frontline emergency updates into dignified, accurate donor appeals and transparency reports that fund rapid shelter deployments.',
    responsibilities: [
      'Coordinate rapid-response appeal campaigns within 24 hours of major crisis activations.',
      'Partner with field teams to uphold dignity-first, informed-consent photography and storytelling standards.',
      'Manage donor stewardship newsletters and annual impact publications.',
    ],
    qualifications: [
      '3+ years in non-profit communications, journalism, or emergency fundraising.',
      'Exceptional editorial judgment and calm execution during high-volume news cycles.',
    ],
    benefits: [
      'Hybrid London studio, 28 days leave, pension match',
    ],
    applicationEmail: 'comms@shelterhope.org',
    deadline: new Date('2027-02-28'),
  },
  {
    title: 'Accessibility & Localization Product Designer',
    organization: 'OpenHorizon',
    organizationInfo: {
      about:
        'OpenHorizon builds open-source geospatial and resource-mapping software that helps humanitarian coalitions direct food, water, and clinic aid where gaps are sharpest.',
      website: 'https://openhorizon.dev',
      size: '25-45 staff & contributors',
      founded: '2019',
      headquarters: 'Remote / Global',
      verified: true,
    },
    cause: 'Tech for Good',
    city: 'Remote',
    location: 'Remote / Global',
    jobType: 'Part-time',
    workMode: 'Remote',
    compensation: '$35 - $45 / hour (24 hrs/wk)',
    experienceLevel: 'Mid-level (2+ yrs)',
    summary:
      'Design multilingual, WCAG AA-compliant interfaces for field relief workers using low-end mobile devices.',
    description:
      'Shape intuitive mobile-first workflows that work offline and across right-to-left and multi-script languages for humanitarian field teams.',
    responsibilities: [
      'Conduct remote usability testing with NGO field staff in low-connectivity environments.',
      'Maintain OpenHorizon’s accessible Figma component library and high-contrast color tokens.',
      'Collaborate directly with frontend engineers to verify keyboard and screen-reader fidelity.',
    ],
    qualifications: [
      'Portfolio demonstrating accessible, responsive UI/UX systems.',
      'Familiarity with Figma and WCAG 2.1 AA standards.',
    ],
    benefits: [
      '100% remote async team, flexible hours, annual tech stipend',
    ],
    applicationEmail: 'design@openhorizon.dev',
    deadline: new Date('2027-03-30'),
  },
  {
    title: 'Maternal Health Outreach Nurse',
    organization: 'MedReach Global',
    organizationInfo: {
      about:
        'MedReach Global deploys solar-powered mobile primary care units to coastal and island communities facing seasonal healthcare access gaps.',
      website: 'https://medreachglobal.org',
      size: '150-300 staff & volunteers',
      founded: '2011',
      headquarters: 'Manila, Philippines',
      verified: true,
    },
    cause: 'Healthcare',
    city: 'Manila',
    location: 'Manila, Philippines (On-site)',
    jobType: 'Full-time',
    workMode: 'On-site',
    compensation: '$28,000 - $34,000 / year',
    experienceLevel: 'Mid-level (2+ yrs)',
    summary:
      'Deliver prenatal screenings, immunization counseling, and midwife training across rural coastal clinics.',
    description:
      'Lead mobile prenatal care clinics and mentor barangay health workers on early-risk maternal screening and safe referral pathways.',
    responsibilities: [
      'Perform routine antenatal checkups, nutrition counseling, and point-of-care screenings.',
      'Mentor local community midwives and coordinate hospital referrals for high-risk pregnancies.',
      'Maintain accurate, confidential patient charts across clinic rotations.',
    ],
    qualifications: [
      'Active Registered Nurse or Midwifery license.',
      '2+ years in maternal, community, or public health care.',
    ],
    benefits: [
      'Comprehensive medical coverage, continuing clinical education stipend',
    ],
    applicationEmail: 'clinical@medreachglobal.org',
    deadline: new Date('2027-03-18'),
  },
];

async function seedDatabase() {
  const connected = await connectDB();
  if (!connected) {
    console.error('[Seed] Cannot seed without a valid MongoDB Atlas connection.');
    process.exit(1);
  }

  await Job.deleteMany({});
  await Job.insertMany(SAMPLE_JOBS);

  await ImpactMetric.deleteMany({});
  await ImpactMetric.create({
    ngosJoined: 420,
    jobsPosted: 1850,
    volunteersPlaced: 12400,
  });

  console.log(`[Seed] Seeded ${SAMPLE_JOBS.length} NGO jobs and impact metrics.`);
  await mongoose.disconnect();
}

seedDatabase().catch((err) => {
  console.error('[Seed] Failed:', err);
  process.exit(1);
});
