export const TOOLKIT_CATEGORIES = [
  {
    id: "llc_formation",
    title: "LLC Formation",
    icon: "building",
    steps: [
      {
        id: "llc_1",
        title: "Choose your business entity type",
        description:
          "LLC recommended for liability protection and tax flexibility",
        estimatedTime: "1 hour",
        resources: [
          {
            label: "IRS Entity Guide",
            url: "https://www.irs.gov/businesses/small-businesses-self-employed/business-structures",
          },
        ],
      },
      {
        id: "llc_2",
        title: "Register LLC with your state",
        description:
          "File Articles of Organization with your Secretary of State",
        estimatedTime: "2-3 days",
        cost: "$50-$500 (varies by state)",
        resources: [
          {
            label: "State Filing Info",
            url: "https://www.sba.gov/business-guide/launch-your-business/register-your-business",
          },
        ],
      },
      {
        id: "llc_3",
        title: "Obtain your EIN from the IRS",
        description:
          "Free federal tax ID number required for banking and taxes",
        estimatedTime: "15 minutes",
        cost: "Free",
        resources: [
          {
            label: "Apply for EIN",
            url: "https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online",
          },
        ],
      },
      {
        id: "llc_4",
        title: "Draft Operating Agreement",
        description:
          "Internal document outlining ownership and operating procedures",
        estimatedTime: "2-3 hours",
        resources: [
          {
            label: "Operating Agreement Template",
            url: "https://www.sba.gov/business-guide/launch-your-business/choose-business-structure",
          },
        ],
      },
      {
        id: "llc_5",
        title: "File for business licenses",
        description:
          "Check city/county requirements for general business licenses",
        estimatedTime: "1-2 weeks",
        cost: "$50-$400",
      },
    ],
  },
  {
    id: "banking",
    title: "Business Banking",
    icon: "credit-card",
    steps: [
      {
        id: "bank_1",
        title: "Open business bank account",
        description:
          "Separate personal and business finances (required for LLC protection)",
        estimatedTime: "1-2 hours",
        resources: [
          {
            label: "Business Banking Guide",
            url: "https://www.sba.gov/business-guide/manage-your-business/manage-business-finances",
          },
        ],
      },
      {
        id: "bank_2",
        title: "Set up merchant services",
        description: "Enable credit card processing for client payments",
        estimatedTime: "3-5 days",
        cost: "2.9% + $0.30 per transaction (typical)",
      },
      {
        id: "bank_3",
        title: "Choose accounting software",
        description:
          "QuickBooks or Wave for tracking income, expenses, and invoicing",
        estimatedTime: "2-3 hours",
        cost: "$0-$30/month",
      },
      {
        id: "bank_4",
        title: "Set up business credit card",
        description: "Build business credit and separate expenses",
        estimatedTime: "1-2 weeks",
      },
    ],
  },
  {
    id: "insurance",
    title: "Insurance Coverage",
    icon: "shield",
    steps: [
      {
        id: "ins_1",
        title: "Professional Liability Insurance",
        description:
          "Required by most contracts - protects against malpractice claims",
        estimatedTime: "2-3 days",
        cost: "$800-$3,000/year",
        coverage: "$1M-$2M recommended",
        resources: [
          {
            label: "BACB Insurance Requirements",
            url: "https://www.bacb.com/ethics-information/ethics-resources/",
          },
        ],
      },
      {
        id: "ins_2",
        title: "General Liability Insurance",
        description:
          "Covers bodily injury, property damage at your practice location",
        estimatedTime: "2-3 days",
        cost: "$400-$1,500/year",
        coverage: "$1M-$2M recommended",
      },
      {
        id: "ins_3",
        title: "Cyber Liability Insurance",
        description: "HIPAA breach protection and data security incidents",
        estimatedTime: "1-2 days",
        cost: "$500-$2,000/year",
        coverage: "$250K-$1M recommended",
      },
      {
        id: "ins_4",
        title: "Workers Compensation (if hiring)",
        description: "Required in most states when you have employees",
        estimatedTime: "1 week",
        cost: "Varies by state and payroll",
      },
    ],
  },
  {
    id: "licensing",
    title: "BCBA Licensing",
    icon: "user-check",
    steps: [
      {
        id: "lic_1",
        title: "Maintain BACB certification",
        description:
          "Keep your Board Certified Behavior Analyst credential current",
        estimatedTime: "Ongoing",
        cost: "$245 recertification cycle",
        resources: [
          {
            label: "BACB Recertification",
            url: "https://www.bacb.com/bcba-recertification/",
          },
        ],
      },
      {
        id: "lic_2",
        title: "Apply for state-level BCBA license",
        description: "Required in many states - check your state requirements",
        estimatedTime: "2-8 weeks",
        cost: "$100-$500 (varies by state)",
        resources: [
          {
            label: "BACB License Requirements",
            url: "https://www.bacb.com/u-s-licensure-of-behavior-analysts/",
          },
        ],
      },
      {
        id: "lic_3",
        title: "Obtain NPI number",
        description:
          "National Provider Identifier required for insurance billing",
        estimatedTime: "10-15 minutes",
        cost: "Free",
        resources: [
          { label: "Apply for NPI", url: "https://nppes.cms.hhs.gov/" },
        ],
      },
      {
        id: "lic_4",
        title: "Register with CAQH",
        description:
          "Provider credentialing database used by most insurance companies",
        estimatedTime: "2-3 hours",
        cost: "Free",
        resources: [
          { label: "CAQH ProView", url: "https://proview.caqh.org/" },
        ],
      },
      {
        id: "lic_5",
        title: "Complete background checks",
        description:
          "FBI fingerprinting and state background checks (required by payers)",
        estimatedTime: "2-4 weeks",
        cost: "$50-$150",
      },
    ],
  },
  {
    id: "telehealth",
    title: "Telehealth Setup",
    icon: "monitor",
    steps: [
      {
        id: "tele_1",
        title: "Choose HIPAA-compliant platform",
        description:
          "Zoom for Healthcare, Doxy.me, or SimplePractice Telehealth",
        estimatedTime: "2-3 hours",
        cost: "$0-$50/month",
        resources: [
          {
            label: "HIPAA Telehealth Guide",
            url: "https://www.hhs.gov/hipaa/for-professionals/special-topics/emergency-preparedness/notification-enforcement-discretion-telehealth/index.html",
          },
        ],
      },
      {
        id: "tele_2",
        title: "Create telehealth consent forms",
        description:
          "Client agreement for virtual services and technology requirements",
        estimatedTime: "1-2 hours",
      },
      {
        id: "tele_3",
        title: "Review state telehealth regulations",
        description:
          "Interstate practice rules and state-specific requirements",
        estimatedTime: "2-3 hours",
        resources: [
          {
            label: "State Telehealth Laws",
            url: "https://www.cchpca.org/topic/cross-state-licensing-professional-requirements/",
          },
        ],
      },
      {
        id: "tele_4",
        title: "Set up backup communication plan",
        description:
          "Phone number and procedures for tech failures during sessions",
        estimatedTime: "30 minutes",
      },
    ],
  },
];
