export const STACKS = [
  { id: "all", name: "All Tools", emoji: "🔧" },
  {
    id: "foundation",
    name: "Foundation Stack",
    emoji: "🏗️",
    description: "Business setup essentials",
  },
  {
    id: "clinical",
    name: "Clinical Stack",
    emoji: "📋",
    description: "EMR, billing, telehealth",
  },
  {
    id: "non-clinical",
    name: "Non-Clinical Stack",
    emoji: "👥",
    description: "Community, courses, consulting",
  },
  {
    id: "ai",
    name: "AI & Automation Stack",
    emoji: "🤖",
    description: "AI tools and workflow automation",
  },
];

export const CATEGORIES = [
  { id: "all", name: "All Categories" },
  { id: "community", name: "Community & Courses" },
  { id: "insurance", name: "Insurance & Compliance" },
  { id: "automation", name: "Automation & AI" },
  { id: "collaboration", name: "Collaboration & Storage" },
  { id: "ai-assistant", name: "AI Research Assistant" },
  { id: "scheduling", name: "Scheduling & Booking" },
];

export const toolsData = [
  {
    id: "skool",
    name: "Skool",
    slug: "skool",
    category: "community",
    stack: "non-clinical",
    icon: "🎓",
    websiteUrl: "https://www.skool.com",
    affiliateUrl: "",
    pricing: {
      model: "Paid",
      amount: "$99/month",
      details: "Flat rate, unlimited members",
    },
    descriptionShort:
      "All-in-one community platform for courses, coaching groups, and membership sites",
    whyBCBAsUse:
      "Build paid parent coaching communities, supervision cohorts, or OBM masterminds without expensive course platforms",
    buildABANote:
      "Best for Parent Coaching and OBM Consulting tracks. No HIPAA compliance needed for non-clinical educational content. Replaces Kajabi ($3K/year), Mighty Networks, and Circle combined.",
    useCases: [
      "Parent coaching membership ($97-297/mo recurring)",
      "BCBA supervision cohorts (6-12 BCaBAs per group)",
      "OBM mastermind communities",
      "Non-clinical course delivery",
    ],
    revenueTrackFit: ["PC", "OBM", "EDU"],
    recommended: true,
    popularityScore: 10,
    searchKeywords: [
      "community platform",
      "course hosting",
      "membership site",
      "parent coaching",
      "group coaching",
      "skool alternative kajabi",
    ],
  },
  {
    id: "perspective",
    name: "Perspective",
    slug: "perspective",
    category: "insurance",
    stack: "clinical",
    icon: "🏥",
    websiteUrl: "https://www.perspective.co",
    affiliateUrl: "",
    pricing: {
      model: "Paid",
      amount: "Starting at $149/month",
      details: "Per clinician pricing",
    },
    descriptionShort:
      "Modern EMR and practice management software built for behavior health providers",
    whyBCBAsUse:
      "Manage clinical caseloads, insurance billing, and HIPAA-compliant documentation without legacy EMR complexity",
    buildABANote:
      "Top choice for Clinical Therapy and Assessment Services tracks. Superior to CentralReach for solo/small practices. Built-in credentialing and claims management saves 10+ hours/week on billing.",
    useCases: [
      "Clinical session notes (SOAP format)",
      "Insurance billing and claims",
      "Client scheduling and reminders",
      "Treatment plan documentation",
    ],
    revenueTrackFit: ["TH", "AS", "SUP"],
    recommended: true,
    popularityScore: 9,
    searchKeywords: [
      "emr",
      "practice management",
      "insurance billing",
      "hipaa compliant",
      "centralreach alternative",
      "behavioral health software",
    ],
  },
  {
    id: "lindy",
    name: "Lindy",
    slug: "lindy",
    category: "automation",
    stack: "ai",
    icon: "⚡",
    websiteUrl: "https://www.lindy.ai",
    affiliateUrl: "",
    pricing: {
      model: "Freemium",
      amount: "Free tier available, Pro from $49/month",
      details: "Usage-based pricing",
    },
    descriptionShort:
      "AI automation platform that handles repetitive tasks like email triage, scheduling, and data entry",
    whyBCBAsUse:
      "Automate administrative tasks (client intake emails, appointment confirmations, data organization) to focus on billable clinical or consulting work",
    buildABANote:
      "Essential for all tracks. Set up automations for client onboarding emails, session reminder sequences, and data graphing. Saves 5-10 hours/week on non-billable admin work. Unlike Zapier, Lindy uses AI to make decisions.",
    useCases: [
      "Auto-respond to intake inquiries",
      "Schedule appointment reminders",
      "Organize client data from emails",
      "Summarize meeting notes",
    ],
    revenueTrackFit: ["PC", "EDU", "OBM", "SUP", "TH", "AS"],
    recommended: true,
    popularityScore: 8,
    searchKeywords: [
      "ai automation",
      "workflow automation",
      "zapier alternative",
      "ai assistant",
      "email automation",
      "scheduling automation",
    ],
  },
  {
    id: "next-insurance",
    name: "Next Insurance",
    slug: "next-insurance",
    category: "insurance",
    stack: "foundation",
    icon: "🛡️",
    websiteUrl: "https://www.nextinsurance.com",
    affiliateUrl: "",
    pricing: {
      model: "Paid",
      amount: "Starting at $500/year",
      details: "Professional liability for BCBAs",
    },
    descriptionShort:
      "Professional liability insurance designed for small businesses and independent practitioners",
    whyBCBAsUse:
      "Get affordable BCBA malpractice insurance in minutes without traditional broker hassles or APA membership requirements",
    buildABANote:
      "Required for all clinical tracks (Therapy, Assessment, Supervision). Covers both 1099 contract work and independent practice. Instant online quotes, no phone calls. BACB accepted.",
    useCases: [
      "Professional liability coverage",
      "General liability for office/clinic",
      "Cyber liability for telehealth",
      "Independent contractor coverage",
    ],
    revenueTrackFit: ["TH", "AS", "SUP", "PC"],
    recommended: true,
    popularityScore: 9,
    searchKeywords: [
      "bcba insurance",
      "professional liability",
      "malpractice insurance",
      "independent contractor insurance",
      "behavior analyst insurance",
    ],
  },
  {
    id: "notebooklm",
    name: "Google NotebookLM",
    slug: "notebooklm",
    category: "ai-assistant",
    stack: "ai",
    icon: "📓",
    websiteUrl: "https://notebooklm.google.com",
    affiliateUrl: "",
    pricing: {
      model: "Free",
      amount: "Free",
      details: "No cost, Google account required",
    },
    descriptionShort:
      "AI research assistant that analyzes your documents, creates summaries, and answers questions about your sources",
    whyBCBAsUse:
      "Synthesize ABA research papers, analyze client data trends, and create literature reviews for treatment plans or OBM proposals",
    buildABANote:
      'Game-changer for Educator PD and OBM Consulting tracks. Upload research PDFs or client data, ask questions like "What interventions worked best for escape-maintained behavior?" Great for creating training content.',
    useCases: [
      "Literature review for treatment plans",
      "Summarize ABA research papers",
      "Analyze session data patterns",
      "Create training material from sources",
    ],
    revenueTrackFit: ["EDU", "OBM", "SUP"],
    recommended: true,
    popularityScore: 8,
    searchKeywords: [
      "ai research assistant",
      "document analysis",
      "literature review",
      "research summarization",
      "google ai",
    ],
  },
  {
    id: "google-workspace",
    name: "Google Workspace",
    slug: "google-workspace",
    category: "collaboration",
    stack: "foundation",
    icon: "📁",
    websiteUrl: "https://workspace.google.com",
    affiliateUrl: "",
    pricing: {
      model: "Paid",
      amount: "Starting at $6/user/month",
      details: "Business Starter plan",
    },
    descriptionShort:
      "Professional email, cloud storage, and collaboration tools with HIPAA-compliant Business Associate Agreement",
    whyBCBAsUse:
      "Get HIPAA-compliant email (@yourbusiness.com), file storage, and client communication tools without managing servers",
    buildABANote:
      "Required for clinical tracks. Gmail with custom domain looks professional, Google Drive with BAA is HIPAA-compliant for storing session notes/assessments. Sheets works for simple data tracking. Avoid personal Gmail for client communication.",
    useCases: [
      "Professional email (@yourpractice.com)",
      "HIPAA-compliant file storage",
      "Shared calendars for scheduling",
      "Client document collaboration",
    ],
    revenueTrackFit: ["TH", "AS", "SUP", "PC", "EDU", "OBM"],
    recommended: true,
    popularityScore: 10,
    searchKeywords: [
      "google workspace",
      "hipaa compliant email",
      "business email",
      "cloud storage",
      "professional email",
      "baa agreement",
    ],
  },
  {
    id: "ai-assistants",
    name: "AI Assistants",
    slug: "ai-assistants",
    category: "ai-assistant",
    stack: "ai",
    icon: "🤖",
    websiteUrl: "https://www.perplexity.ai",
    affiliateUrl: "",
    pricing: {
      model: "Freemium",
      amount: "Free tiers available, Pro $20-30/month",
      details: "ChatGPT, Claude, Perplexity",
    },
    descriptionShort:
      "AI research assistants (Perplexity, ChatGPT, Claude) for writing treatment plans, creating content, and answering clinical questions",
    whyBCBAsUse:
      "Draft session notes, create parent training materials, write blog posts, and research ABA interventions in minutes instead of hours",
    buildABANote:
      "Essential for all tracks. Perplexity for research (cites sources), ChatGPT for content generation, Claude for document analysis. Use for non-clinical work: marketing copy, email templates, curriculum outlines. Never replace clinical judgment.",
    useCases: [
      "Research ABA interventions quickly",
      "Draft parent handouts and guides",
      "Write marketing content",
      "Create training curriculum outlines",
    ],
    revenueTrackFit: ["PC", "EDU", "OBM", "SUP", "TH", "AS"],
    recommended: true,
    popularityScore: 10,
    searchKeywords: [
      "ai assistant",
      "chatgpt",
      "claude",
      "perplexity",
      "ai writing",
      "content creation",
      "research assistant",
    ],
  },
  {
    id: "cal-com",
    name: "Cal.com",
    slug: "cal-com",
    category: "scheduling",
    stack: "non-clinical",
    icon: "📅",
    websiteUrl: "https://cal.com",
    affiliateUrl: "",
    pricing: {
      model: "Freemium",
      amount: "Free tier available, Pro from $12/month",
      details: "Per user pricing",
    },
    descriptionShort:
      "Open-source scheduling platform for consultations, discovery calls, and client bookings",
    whyBCBAsUse:
      "Automate scheduling for discovery calls, parent consultations, and supervision sessions without back-and-forth emails",
    buildABANote:
      "Perfect for Parent Coaching, OBM Consulting, and Educator PD tracks. Better than Calendly for BCBA use cases: HIPAA-friendly with self-hosting option, custom booking forms, payment integration. Embed on your website for instant bookings.",
    useCases: [
      "Discovery call scheduling",
      "Parent consultation bookings",
      "Supervision session scheduling",
      "Workshop registration",
    ],
    revenueTrackFit: ["PC", "OBM", "EDU"],
    recommended: true,
    popularityScore: 7,
    searchKeywords: [
      "scheduling software",
      "calendly alternative",
      "booking system",
      "appointment scheduling",
      "cal.com",
      "client scheduling",
    ],
  },
];

export function getAllTools() {
  return [...toolsData];
}

export function getToolsByStack(stackId) {
  if (stackId === "all") return [...toolsData];
  return toolsData.filter((tool) => tool.stack === stackId);
}

export function getToolsByCategory(categoryId) {
  if (categoryId === "all") return [...toolsData];
  return toolsData.filter((tool) => tool.category === categoryId);
}

export function getRecommendedTools() {
  return toolsData.filter((tool) => tool.recommended);
}

export function searchTools(query) {
  const lowerQuery = query.toLowerCase();
  return toolsData.filter(
    (tool) =>
      tool.name.toLowerCase().includes(lowerQuery) ||
      tool.descriptionShort.toLowerCase().includes(lowerQuery) ||
      tool.whyBCBAsUse.toLowerCase().includes(lowerQuery) ||
      tool.buildABANote.toLowerCase().includes(lowerQuery) ||
      tool.searchKeywords.some((keyword) => keyword.includes(lowerQuery)),
  );
}

export function getToolBySlug(slug) {
  return toolsData.find((tool) => tool.slug === slug);
}
