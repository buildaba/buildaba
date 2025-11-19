// SEO Configuration for Build ABA Platform
// Based on BCBA keyword research and LLM optimization best practices
// Last Updated: November 19, 2025

const BASE_URL = "https://buildaba.com"; // Update with your actual domain
const DEFAULT_IMAGE = `${BASE_URL}/og-default.png`;

export const seoConfig = {
  // Default/Fallback SEO
  default: {
    title: "Build ABA - Independent BCBA Practice Platform",
    description:
      "Build ABA helps BCBAs transition from employment to independent practice with practice model assessments, compliance tools, templates, and AI guidance. Start free today.",
    image: DEFAULT_IMAGE,
    type: "website",
  },

  // Homepage
  "/": {
    title:
      "BCBA Independent Practice Platform | Build ABA - Find Your Practice Model",
    description:
      "Take our free 3-minute assessment to discover which BCBA practice model fits your goals. Get personalized guidance, compliance checklists, and templates to launch your independent ABA practice.",
    keywords:
      "BCBA private practice, start ABA practice, BCBA business setup, practice model assessment, independent BCBA, ABA therapy business",
    image: `${BASE_URL}/og-homepage.png`,
    type: "website",
  },

  // Practice Model Assessment (Quiz Flow)
  "/quiz/start": {
    title:
      "Free BCBA Practice Model Assessment | Find Your Best ABA Business Model",
    description:
      "Unsure which BCBA practice model is right for you? Take our 8-question assessment to get personalized recommendations based on your experience, budget, and goals. Results in 3 minutes.",
    keywords:
      "BCBA practice assessment, which ABA practice model, BCBA business model quiz, parent coaching vs clinic, BCBA practice comparison",
    image: `${BASE_URL}/og-quiz.png`,
    type: "website",
  },

  "/quiz": {
    title: "BCBA Practice Model Assessment - Build ABA",
    description:
      "Answer 8 strategic questions about your experience, budget, and goals to discover your ideal BCBA practice model. Free personalized results with next steps.",
    keywords: "BCBA assessment, practice model quiz, ABA business planning",
    type: "website",
    noindex: false,
  },

  "/quiz/processing": {
    title: "Analyzing Your BCBA Practice Model - Build ABA",
    description:
      "Analyzing your responses to recommend the best practice models for your independent BCBA practice.",
    noindex: true,
  },

  "/quiz/loading": {
    title: "Loading Your Results - Build ABA",
    description:
      "Preparing your personalized BCBA practice model recommendations.",
    noindex: true,
  },

  "/quiz/signup": {
    title: "Sign Up - BCBA Practice Platform | Build ABA",
    description:
      "Create your free Build ABA account to access your personalized practice model dashboard, compliance toolkit, and AI assistant.",
    keywords: "BCBA platform signup, ABA business tools, practice management",
    noindex: false,
  },

  "/quiz/results/:resultId": {
    title: "Your BCBA Practice Model Results | Build ABA",
    description:
      "Your personalized practice model recommendations based on your experience, budget, and goals. Start building your independent BCBA practice today.",
    keywords:
      "BCBA practice recommendations, personalized practice model, ABA business plan",
    noindex: true, // User-specific, should not be indexed
  },

  // Practice Model Pages (6 tracks)
  "/track/parent-coaching": {
    title:
      "Parent Coaching BCBA Practice Model | Low-Overhead ABA Business Startup",
    description:
      "Launch a parent coaching BCBA practice with minimal overhead. Learn startup costs ($1,200-$4,000), revenue potential ($5,000-$6,000/month), and step-by-step setup guidance for telehealth parent training.",
    keywords:
      "parent coaching BCBA, BCBA parent training business, low overhead ABA practice, telehealth BCBA, parent consultation model",
    image: `${BASE_URL}/og-parent-coaching.png`,
    type: "article",
  },

  "/track/in-home-services": {
    title: "In-Home ABA Services | BCBA Practice Model for Home-Based Therapy",
    description:
      "Start an in-home ABA therapy practice. Understand startup costs, insurance credentialing, RBT hiring, and client acquisition strategies for home-based BCBA services.",
    keywords:
      "in-home ABA practice, home-based BCBA services, ABA therapy startup, BCBA credentialing, RBT supervision",
    image: `${BASE_URL}/og-in-home.png`,
    type: "article",
  },

  "/track/clinic-based": {
    title: "Clinic-Based ABA Practice | BCBA Clinic Startup Guide & Costs",
    description:
      "Launch a clinic-based ABA practice. Learn facility requirements, startup costs ($100k-$300k), insurance credentialing, staffing plans, and scaling strategies for BCBA clinics.",
    keywords:
      "clinic-based ABA, BCBA clinic startup, ABA clinic costs, facility requirements, clinic credentialing",
    image: `${BASE_URL}/og-clinic.png`,
    type: "article",
  },

  "/track/school-community": {
    title: "School & Community-Based ABA Services | BCBA Consultation Model",
    description:
      "Provide school and community-based BCBA services. Navigate school contracts, IEP collaboration, natural environment teaching, and community partnership strategies.",
    keywords:
      "school-based BCBA, community ABA services, school consultation, IEP behavior support, natural environment teaching",
    image: `${BASE_URL}/og-school.png`,
    type: "article",
  },

  "/track/telehealth": {
    title:
      "Telehealth ABA Practice | BCBA Virtual Services & Remote Supervision",
    description:
      "Launch a telehealth BCBA practice. Set up virtual ABA therapy, remote RBT supervision, HIPAA-compliant platforms, and insurance credentialing for tele-behavior analysis.",
    keywords:
      "telehealth BCBA, virtual ABA therapy, remote supervision, tele-behavior analysis, online BCBA services",
    image: `${BASE_URL}/og-telehealth.png`,
    type: "article",
  },

  "/track/hybrid": {
    title: "Hybrid BCBA Practice Model | Multi-Service ABA Business Strategy",
    description:
      "Build a hybrid BCBA practice combining multiple service models. Manage clinic + telehealth + parent coaching with operational efficiency and scaling strategies.",
    keywords:
      "hybrid BCBA practice, multi-model ABA business, diversified practice, BCBA scaling strategies",
    image: `${BASE_URL}/og-hybrid.png`,
    type: "article",
  },

  // Practice Models Overview
  "/tracks": {
    title: "6 BCBA Practice Models Compared | Choose Your ABA Business Type",
    description:
      "Compare all 6 BCBA practice models: Parent Coaching, In-Home, Clinic-Based, School/Community, Telehealth, and Hybrid. See startup costs, revenue potential, and ideal fit for each model.",
    keywords:
      "BCBA practice models comparison, ABA business types, practice model comparison, BCBA startup options",
    image: `${BASE_URL}/og-tracks.png`,
    type: "website",
  },

  // Dashboard (Auth Required)
  "/dashboard": {
    title: "My Practice Dashboard | Build ABA",
    description:
      "Your personalized BCBA practice command center with compliance checklists, AI assistant, learning path, and business tools.",
    keywords: "BCBA dashboard, practice management, ABA business tools",
    noindex: true, // Auth required
  },

  "/dashboard/profile": {
    title: "Profile Settings | Build ABA",
    description:
      "Manage your BCBA profile, practice information, and account settings.",
    noindex: true,
  },

  // Premium Features
  "/toolkit": {
    title: "Practice Launch Toolkit | BCBA Startup Checklists by State",
    description:
      "Free state-specific compliance checklists for BCBA practice launch: LLC formation, liability insurance, credentialing, HIPAA compliance, and business setup. Available for all 50 states.",
    keywords:
      "BCBA practice launch, state compliance checklist, BCBA LLC formation, malpractice insurance, credentialing guide",
    image: `${BASE_URL}/og-toolkit.png`,
    type: "article",
  },

  "/compliance-system": {
    title:
      "Compliance Operating System | BCBA Practice Compliance & HIPAA Tools",
    description:
      "Maintain BCBA practice compliance with HIPAA policies, BACB ethics alignment, state regulations, audit preparation, and documentation templates. Premium feature.",
    keywords:
      "BCBA compliance, HIPAA for ABA practice, BACB ethics, practice audit, compliance documentation",
    image: `${BASE_URL}/og-compliance.png`,
    type: "product",
  },

  "/audit-defense": {
    title: "Audit Defense Toolkit | BCBA Practice Audit Preparation",
    description:
      "Prepare your BCBA practice for insurance audits and compliance reviews. Audit checklists, documentation templates, and response strategies. Premium feature.",
    keywords:
      "BCBA audit preparation, insurance audit defense, compliance review, ABA practice audit",
    image: `${BASE_URL}/og-audit.png`,
    type: "product",
  },

  "/ceu-tracker": {
    title: "CEU Tracker | BACB Recertification & Continuing Education Tracking",
    description:
      "Track BACB continuing education requirements for BCBA recertification. Monitor CEU credits, set reminders, and ensure compliance with BACB renewal deadlines.",
    keywords:
      "BACB CEU tracking, BCBA recertification, continuing education, BACB renewal, CEU management",
    image: `${BASE_URL}/og-ceu.png`,
    type: "product",
  },

  // Templates & Tools
  "/templates": {
    title: "BCBA Business Templates Library | 60+ Customizable ABA Documents",
    description:
      "Download customizable BCBA business templates: client consent forms, treatment contracts, progress notes, staff agreements, HIPAA policies, and financial spreadsheets. Premium access.",
    keywords:
      "BCBA business templates, ABA therapy forms, consent forms, treatment contracts, practice documents",
    image: `${BASE_URL}/og-templates.png`,
    type: "website",
  },

  "/tools": {
    title: "BCBA Business Tools Directory | Practice Management Resources",
    description:
      "Curated directory of essential tools for BCBA practice owners: practice management software, billing platforms, scheduling systems, HIPAA-compliant communication, and more.",
    keywords:
      "BCBA practice management software, ABA billing tools, scheduling platforms, practice resources",
    image: `${BASE_URL}/og-tools.png`,
    type: "website",
  },

  // Marketing Pages
  "/pricing": {
    title: "Build ABA Pricing | Free & Premium Plans for BCBA Practice Owners",
    description:
      "Build ABA pricing: Free plan includes Practice Launch Toolkit and 1 practice model. Premium ($299/year) unlocks all 6 models, templates, AI assistant, and compliance tools. 14-day money-back guarantee.",
    keywords:
      "BCBA platform pricing, Build ABA cost, practice management pricing, ABA business tools cost",
    image: `${BASE_URL}/og-pricing.png`,
    type: "website",
  },

  "/features": {
    title: "Features | BCBA Practice Management Platform Tools & Resources",
    description:
      "Explore Build ABA features: Practice Model Assessment, AI Assistant, Compliance Tools, Template Library, CEU Tracker, and state-specific startup guidance for BCBA practice owners.",
    keywords:
      "BCBA platform features, practice management tools, AI assistant for BCBAs, compliance tools",
    image: `${BASE_URL}/og-features.png`,
    type: "website",
  },

  "/community": {
    title: "BCBA Community | Connect with Independent Practice Owners",
    description:
      "Join the Build ABA community of BCBA practice owners. Share experiences, get peer support, and access exclusive resources for independent behavior analysts.",
    keywords:
      "BCBA community, practice owner network, behavior analyst support, peer mentorship",
    image: `${BASE_URL}/og-community.png`,
    type: "website",
  },

  "/join": {
    title: "Join Build ABA | Start Your BCBA Practice Journey Today",
    description:
      "Join Build ABA to access free practice model assessment, compliance toolkit, and personalized guidance for launching your independent BCBA practice. No credit card required.",
    keywords:
      "join Build ABA, BCBA practice platform, start ABA business, practice assessment",
    image: `${BASE_URL}/og-join.png`,
    type: "website",
  },

  // Company Pages
  "/about": {
    title: "About Build ABA | Mission to Support Independent BCBA Practices",
    description:
      "Build ABA is an independent business education platform (not affiliated with BACB) helping BCBAs transition to independent practice through tools, templates, and guidance aligned with BACB ethics.",
    keywords:
      "about Build ABA, BCBA platform mission, independent practice support, BACB compliance",
    image: `${BASE_URL}/og-about.png`,
    type: "website",
  },

  "/how-it-works": {
    title:
      "How Build ABA Works | 3-Phase Journey from Assessment to Launch to Scale",
    description:
      "Build ABA's 3-phase journey: (1) Take practice model assessment, (2) Access toolkit and guidance to launch, (3) Scale with templates, AI assistant, and compliance tools. Start free today.",
    keywords:
      "how Build ABA works, BCBA practice journey, assessment to launch, practice scaling",
    image: `${BASE_URL}/og-how-it-works.png`,
    type: "website",
  },

  "/affiliate-program": {
    title: "Affiliate Program | Earn 30% Recurring Commission - Build ABA",
    description:
      "Join Build ABA's affiliate program and earn 30% recurring commission on Premium subscriptions. Promote tools BCBAs love and earn passive income. Simple setup, monthly payouts.",
    keywords:
      "Build ABA affiliate, BCBA affiliate program, recurring commission, passive income",
    image: `${BASE_URL}/og-affiliate.png`,
    type: "website",
  },

  // Support Pages
  "/help-center": {
    title: "Help Center | Build ABA Support & FAQs for BCBA Practice Owners",
    description:
      "Get help with Build ABA: Browse FAQs organized by Getting Started, Pricing, Practice Setup, CEU Tracking, Templates, and Technical Support. Quick answers for common questions.",
    keywords:
      "Build ABA help, support center, BCBA platform FAQ, troubleshooting",
    image: `${BASE_URL}/og-help.png`,
    type: "website",
  },

  "/frequently-asked-questions": {
    title:
      "BCBA Practice FAQs | 40+ Answered Questions About Starting ABA Practice",
    description:
      "Comprehensive BCBA practice FAQs: practice models, BACB ethics, pricing, compliance, LLC formation, insurance credentialing, CEU tracking, and more. Get answers to common questions from independent BCBAs.",
    keywords:
      "BCBA practice FAQ, starting ABA practice questions, BCBA business answers, independent practice help",
    image: `${BASE_URL}/og-faq.png`,
    type: "website",
  },

  // Legal Pages
  "/privacy-policy": {
    title: "Privacy Policy | Build ABA Data Protection & User Privacy",
    description:
      "Build ABA Privacy Policy: How we collect, use, and protect your data. HIPAA-aligned practices for BCBA practice owners. Last updated November 2025.",
    keywords:
      "Build ABA privacy policy, data protection, user privacy, HIPAA compliance",
    noindex: false, // Legal pages should be indexed
    type: "website",
  },

  "/terms-of-service": {
    title: "Terms of Service | Build ABA User Agreement & Platform Rules",
    description:
      "Build ABA Terms of Service: User agreement, platform rules, subscription terms, and usage guidelines. Review before using the platform.",
    keywords: "Build ABA terms, user agreement, platform rules, service terms",
    noindex: false,
    type: "website",
  },

  "/bacb-ethics": {
    title: "BACB Ethics & Compliance | Independent Platform Statement",
    description:
      "Build ABA is not affiliated with, endorsed by, or connected to the BACB. We provide business education aligned with BACB Professional and Ethical Compliance Code. Learn about our independent status.",
    keywords:
      "BACB ethics, independent BCBA platform, ethics compliance, BACB affiliation",
    noindex: false,
    type: "website",
  },

  // Auth Pages (Should NOT be indexed)
  "/login": {
    title: "Login | Build ABA - BCBA Practice Platform",
    description:
      "Log in to your Build ABA account to access your practice dashboard, compliance toolkit, and AI assistant.",
    noindex: true,
    type: "website",
  },

  "/sign-up": {
    title: "Sign Up Free | Build ABA - BCBA Practice Platform",
    description:
      "Create your free Build ABA account. No credit card required. Access practice model assessment, compliance toolkit, and personalized guidance.",
    noindex: true,
    type: "website",
  },

  "/settings": {
    title: "Account Settings | Build ABA",
    description: "Manage your Build ABA account settings and preferences.",
    noindex: true,
  },
};

// Helper function to get SEO data for a route
export const getSEOData = (pathname) => {
  // Handle dynamic routes (e.g., /track/:slug, /quiz/results/:id)
  if (pathname.startsWith("/track/")) {
    const slug = pathname.split("/")[2];
    const trackPath = `/track/${slug}`;
    return seoConfig[trackPath] || seoConfig.default;
  }

  if (pathname.startsWith("/quiz/results/")) {
    return seoConfig["/quiz/results/:resultId"];
  }

  // Return exact match or default
  return seoConfig[pathname] || seoConfig.default;
};

// Social media handles (for Schema.org)
export const socialProfiles = {
  twitter: "https://twitter.com/buildaba",
  linkedin: "https://www.linkedin.com/company/buildaba",
  facebook: "https://www.facebook.com/buildaba",
};

// Organization details (for Schema.org)
export const organizationData = {
  name: "Build ABA",
  legalName: "Build ABA Inc.",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  description:
    "Business education platform for Board Certified Behavior Analysts (BCBAs) transitioning to independent practice",
  foundingDate: "2024",
  email: "hello@buildaba.com",
  contactPoint: {
    contactType: "Customer Support",
    email: "support@buildaba.com",
  },
};
