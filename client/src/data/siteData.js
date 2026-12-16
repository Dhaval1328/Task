export const CATEGORIES = [
  { id: 'All', label: 'All Causes' },
  { id: 'Climate & Environment', label: 'Climate & Environment' },
  { id: 'Education', label: 'Education' },
  { id: 'Healthcare', label: 'Healthcare' },
  { id: 'Human Rights', label: 'Human Rights' },
  { id: 'Disaster Relief', label: 'Disaster Relief' },
  { id: 'Tech for Good', label: 'Tech for Good' },
];

export const PARTNER_NGOS = [
  {
    name: 'GreenEarth Alliance',
    focus: 'Reforestation & Climate',
    badge: 'GE',
    accent: 'bg-emerald-100 text-emerald-800',
  },
  {
    name: 'MedReach Global',
    focus: 'Rural Healthcare',
    badge: 'MR',
    accent: 'bg-rose-100 text-rose-800',
  },
  {
    name: 'EduSpark Foundation',
    focus: 'STEM & Literacy',
    badge: 'ES',
    accent: 'bg-amber-100 text-amber-800',
  },
  {
    name: 'WaterFirst Aid',
    focus: 'Clean Water Access',
    badge: 'WF',
    accent: 'bg-sky-100 text-sky-800',
  },
  {
    name: 'CivicBridge',
    focus: 'Civic Advocacy',
    badge: 'CB',
    accent: 'bg-indigo-100 text-indigo-800',
  },
  {
    name: 'ShelterHope',
    focus: 'Crisis Response',
    badge: 'SH',
    accent: 'bg-orange-100 text-orange-800',
  },
  {
    name: 'WildCare Trust',
    focus: 'Biodiversity Protection',
    badge: 'WC',
    accent: 'bg-teal-100 text-teal-800',
  },
  {
    name: 'OpenHorizon',
    focus: 'Humanitarian Tech',
    badge: 'OH',
    accent: 'bg-violet-100 text-violet-800',
  },
];

export const DEFAULT_METRICS = {
  ngosJoined: 420,
  jobsPosted: 1850,
  volunteersPlaced: 12400,
};

export const FALLBACK_OPPORTUNITIES = [
  {
    _id: 'opp-1',
    title: 'Field Climate Program Coordinator',
    organization: 'GreenEarth Alliance',
    category: 'Climate & Environment',
    location: 'Remote / Nairobi, Kenya',
    type: 'Full-time',
    description:
      'Coordinate community reforestation partnerships, track carbon resilience milestones, and support regional NGO leads.',
  },
  {
    _id: 'opp-2',
    title: 'Digital Literacy Curriculum Fellow',
    organization: 'EduSpark Foundation',
    category: 'Education',
    location: 'Hybrid / Bengaluru, India',
    type: 'Fellowship',
    description:
      'Design open-access STEM and digital literacy modules for rural secondary schools and train local educators.',
  },
  {
    _id: 'opp-3',
    title: 'Mobile Clinic Operations Volunteer',
    organization: 'MedReach Global',
    category: 'Healthcare',
    location: 'On-site / Manila, Philippines',
    type: 'Volunteer',
    description:
      'Assist medical outreach teams with patient intake, cold-chain inventory tracking, and community health workshops.',
  },
  {
    _id: 'opp-4',
    title: 'Legal Advocacy & Policy Analyst',
    organization: 'CivicBridge',
    category: 'Human Rights',
    location: 'Remote / Global',
    type: 'Part-time',
    description:
      'Research civic access legislation, draft policy briefs, and support grassroots human rights coalitions.',
  },
  {
    _id: 'opp-5',
    title: 'Emergency Logistics & Rapid Response Lead',
    organization: 'ShelterHope',
    category: 'Disaster Relief',
    location: 'On-site / Regional Hubs',
    type: 'Full-time',
    description:
      'Manage emergency shelter kits, supply-chain routing, and rapid volunteer deployment during climate crises.',
  },
  {
    _id: 'opp-6',
    title: 'Full-Stack Open Data Engineer',
    organization: 'OpenHorizon',
    category: 'Tech for Good',
    location: 'Remote / Global',
    type: 'Volunteer',
    description:
      'Build accessible public dashboards that help humanitarian agencies map clean-water and food security gaps.',
  },
];

export const CORE_VALUES = [
  {
    title: 'Verified Transparency',
    description:
      'Every non-profit on HireNGO undergoes registration and impact verification so candidates know their effort creates real outcomes.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Community-Led Impact',
    description:
      'We prioritize local leadership and grassroots organizations, ensuring solutions are shaped by the communities they serve.',
    iconName: 'HeartHandshake',
  },
  {
    title: 'Equitable Access',
    description:
      'From paid fellowships to flexible remote volunteering, we remove geographic and financial barriers to social-sector careers.',
    iconName: 'Globe',
  },
  {
    title: 'Measurable Outcomes',
    description:
      'We track placements, retention, and program capacity built—never vanity metrics—so NGOs can scale sustainably.',
    iconName: 'Compass',
  },
];

export const ADVISORY_BOARD = [
  {
    name: 'Dr. Amara Okafor',
    role: 'Chair of Humanitarian Strategy',
    organization: 'Former Director, Sahel Resilience Initiative',
    initials: 'AO',
    badgeColor: 'bg-brand-100 text-brand-800',
    bio: 'Two decades leading cross-border disaster relief logistics and community-first climate adaptation programs across West Africa.',
  },
  {
    name: 'Rajeshwari Nair',
    role: 'Advisor, Public Education & Equity',
    organization: 'Co-Founder, Bharat Rural Learning Lab',
    initials: 'RN',
    badgeColor: 'bg-amber-100 text-amber-800',
    bio: 'Pioneered low-bandwidth teacher training networks reaching more than 3,500 public schools across South Asia.',
  },
  {
    name: 'Mateo Valenzuela',
    role: 'Advisor, Civic Technology & Governance',
    organization: 'Executive Fellow, OpenCivic Network',
    initials: 'MV',
    badgeColor: 'bg-sky-100 text-sky-800',
    bio: 'Advises non-profits on ethical data infrastructure, open-source civic tooling, and digital privacy protections.',
  },
  {
    name: 'Claire Lindqvist',
    role: 'Advisor, Non-Profit Talent & Ethics',
    organization: 'Partner, Nordic Social Impact Fund',
    initials: 'CL',
    badgeColor: 'bg-rose-100 text-rose-800',
    bio: 'Specializes in sustainable NGO leadership pipelines, fair compensation standards, and safeguarding compliance.',
  },
];
