// Auto-generated from trackscollection CSV
// Complete validated track data with market intelligence

export const tracksData = [
  {
    id: 1,
    trackName: "Parent/Caregiver Coaching",
    trackSlug: "parent-coaching",
    trackCode: "PC",
    isClinical: false,
    revenueType: "Non-Clinical",
    launchPriority: 1,
    shortDescription:
      "Help parents implement ABA strategies at home without providing direct therapy.",
    heroDescription:
      "Teach parents evidence-based behavior strategies for their kids—without the red tape of clinical services. High demand, low barrier to entry, fast revenue.",
    iconEmoji: "👨‍👩‍👧",
    revenueRangeMin: 75000,
    revenueRangeMax: 150000,
    revenueRangeDisplay: "$75K-$150K/year",
    timeToRevenue: "60-90 days",
    setupComplexity: 60,
    setupComplexityLabel: "Moderate Complexity",
    overallFitScore: 83,
    published: true,
    // Scoring metrics
    marketDemandScore: 90,
    painIntensityScore: 80,
    launchReadinessScore: 70,
    marketTimingScore: 90,
  },
  {
    id: 2,
    trackName: "Educator PD & School Consulting",
    trackSlug: "educator-pd",
    trackCode: "EDU",
    isClinical: false,
    revenueType: "Non-Clinical",
    launchPriority: 2,
    shortDescription:
      "Train teachers and school staff in ABA-based classroom management and behavior support.",
    heroDescription:
      "Partner with schools to deliver professional development and consulting. Institutional contracts, recurring revenue, summers off.",
    iconEmoji: "🏫",
    revenueRangeMin: 80000,
    revenueRangeMax: 180000,
    revenueRangeDisplay: "$80K-$180K/year",
    timeToRevenue: "90-120 days",
    setupComplexity: 65,
    setupComplexityLabel: "Moderate Complexity",
    overallFitScore: 78,
    published: true,
    marketDemandScore: 70,
    painIntensityScore: 80,
    launchReadinessScore: 80,
    marketTimingScore: 90,
  },
  {
    id: 3,
    trackName: "OBM/Clinic Operations Consulting",
    trackSlug: "obm-consulting",
    trackCode: "OBM",
    isClinical: false,
    revenueType: "Non-Clinical",
    launchPriority: 3,
    shortDescription:
      "Optimize ABA clinic operations: billing, staffing, systems, and profitability.",
    heroDescription:
      "Help clinic owners increase profit margins through operational optimization. High-ticket consulting, retainer model, B2B sales.",
    iconEmoji: "🏢",
    revenueRangeMin: 100000,
    revenueRangeMax: 250000,
    revenueRangeDisplay: "$100K-$250K/year",
    timeToRevenue: "30-60 days",
    setupComplexity: 61,
    setupComplexityLabel: "Moderate Complexity",
    overallFitScore: 81,
    published: true,
    marketDemandScore: 92,
    painIntensityScore: 96,
    launchReadinessScore: 71,
    marketTimingScore: 94,
  },
  {
    id: 4,
    trackName: "Clinical Supervision",
    trackSlug: "supervision",
    trackCode: "SUP",
    isClinical: true,
    revenueType: "Clinical",
    launchPriority: 4,
    shortDescription:
      "Provide fieldwork supervision to RBTs and BCaBAs pursuing BCBA certification.",
    heroDescription:
      "Mentor the next generation of BCBAs while earning steady income. Low overhead, flexible schedule, high demand.",
    iconEmoji: "🎓",
    revenueRangeMin: 60000,
    revenueRangeMax: 180000,
    revenueRangeDisplay: "$60K-$180K/year",
    timeToRevenue: "30-60 days",
    setupComplexity: 55,
    setupComplexityLabel: "Moderate Complexity",
    overallFitScore: 76,
    published: true,
    marketDemandScore: 100,
    painIntensityScore: 80,
    launchReadinessScore: 80,
    marketTimingScore: 90,
  },
  {
    id: 5,
    trackName: "Clinical Therapy Services",
    trackSlug: "clinical-therapy",
    trackCode: "TH",
    isClinical: true,
    revenueType: "Clinical",
    launchPriority: 5,
    shortDescription:
      "Provide direct ABA therapy services to clients with autism or developmental disabilities.",
    heroDescription:
      "The core clinical service. Insurance-funded or private pay. Highest revenue ceiling but most infrastructure required.",
    iconEmoji: "🧩",
    revenueRangeMin: 80000,
    revenueRangeMax: 1000000,
    revenueRangeDisplay: "$80K-$1M+/year",
    timeToRevenue: "90-180 days",
    setupComplexity: 85,
    setupComplexityLabel: "High Complexity",
    overallFitScore: 72,
    published: true,
    marketDemandScore: 100,
    painIntensityScore: 90,
    launchReadinessScore: 50,
    marketTimingScore: 70,
  },
  {
    id: 6,
    trackName: "Clinical Assessment",
    trackSlug: "assessment",
    trackCode: "AS",
    isClinical: true,
    revenueType: "Clinical",
    launchPriority: 6,
    shortDescription:
      "Conduct comprehensive functional behavior assessments and diagnostic evaluations.",
    heroDescription:
      "High-ticket evaluations for families and schools. Specialized expertise, strong demand, project-based income.",
    iconEmoji: "📋",
    revenueRangeMin: 90000,
    revenueRangeMax: 250000,
    revenueRangeDisplay: "$90K-$250K/year",
    timeToRevenue: "90-120 days",
    setupComplexity: 78,
    setupComplexityLabel: "Moderate-High Complexity",
    overallFitScore: 75,
    published: true,
    marketDemandScore: 88,
    painIntensityScore: 91,
    launchReadinessScore: 60,
    marketTimingScore: 87,
  },
];

// Helper function to get track by slug
export const getTrackBySlug = (slug) => {
  return tracksData.find((track) => track.trackSlug === slug);
};

// Helper function to get track by code
export const getTrackByCode = (code) => {
  return tracksData.find((track) => track.trackCode === code);
};

// Helper function to get all non-clinical tracks
export const getNonClinicalTracks = () => {
  return tracksData.filter((track) => !track.isClinical);
};

// Helper function to get all clinical tracks
export const getClinicalTracks = () => {
  return tracksData.filter((track) => track.isClinical);
};
