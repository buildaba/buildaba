-- Seed: Florida Practice Launch Assistant Content
-- Run this AFTER extend_compliance_hierarchy.sql
-- This populates Section 1 (Practice Launch) of the Compliance Operating System

-- ============================================
-- Florida LLC Formation Content
-- ============================================
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  affiliate_links,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_os',
  'practice_launch',
  'llc_formation',
  'Florida LLC Formation Guide',
  '{
    "steps": [
      {
        "id": "fl_llc_1",
        "title": "Search business name availability",
        "description": "Check Florida Division of Corporations database (Sunbiz.org) to verify your desired business name is available",
        "url": "https://dos.myflorida.com/sunbiz/search/",
        "estimated_time": "15 minutes",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_llc_2",
        "title": "Reserve your business name (optional)",
        "description": "Reserve your LLC name online for 120 days while you complete formation",
        "url": "https://dos.myflorida.com/sunbiz/",
        "estimated_time": "10 minutes",
        "cost": "$35",
        "required": false
      },
      {
        "id": "fl_llc_3",
        "title": "File Articles of Organization",
        "description": "Submit your LLC formation documents through the Florida Sunbiz portal",
        "url": "https://dos.myflorida.com/sunbiz/",
        "estimated_time": "45 minutes",
        "cost": "$125",
        "required": true,
        "affiliate_option": true
      },
      {
        "id": "fl_llc_4",
        "title": "Designate a Registered Agent",
        "description": "Appoint a registered agent with a Florida street address (not P.O. Box) available during business hours",
        "estimated_time": "20 minutes",
        "cost": "$100-$300/year",
        "required": true,
        "affiliate_option": true
      },
      {
        "id": "fl_llc_5",
        "title": "Create an Operating Agreement",
        "description": "Draft an LLC operating agreement outlining ownership, management, and operational procedures",
        "estimated_time": "2 hours",
        "cost": "$0 (DIY) or $200-$500 (attorney)",
        "required": false
      }
    ],
    "requirements": {
      "naming": "Must include LLC, L.L.C., or Limited Liability Company",
      "processing_time": "5-7 business days online, longer by mail",
      "annual_report": "Required annually, due May 1st, $138.75 fee"
    }
  }',
  '{
    "zenbusiness": {
      "url": "https://www.zenbusiness.com/?ref=buildaba",
      "description": "Professional LLC formation service - handles all paperwork",
      "commission_type": "Per sale",
      "estimated_commission": "$100-$150"
    },
    "northwest": {
      "url": "https://www.northwestregisteredagent.com/?ref=buildaba",
      "description": "Registered agent + LLC formation services",
      "commission_type": "Per sale",
      "estimated_commission": "$75-$125"
    }
  }',
  'free',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- Florida Business Banking Content
-- ============================================
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  affiliate_links,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_os',
  'practice_launch',
  'banking',
  'Florida Business Banking Setup',
  '{
    "steps": [
      {
        "id": "fl_bank_1",
        "title": "Obtain your EIN from IRS",
        "description": "Apply for your Employer Identification Number (required for business banking)",
        "url": "https://www.irs.gov/businesses/small-businesses-self-employed/apply-for-an-employer-identification-number-ein-online",
        "estimated_time": "15 minutes",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_bank_2",
        "title": "Gather required documents",
        "description": "Prepare: EIN confirmation letter, Articles of Organization, Operating Agreement, Florida business license, and ID for all members with 25%+ ownership",
        "estimated_time": "30 minutes",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_bank_3",
        "title": "Choose a business bank",
        "description": "Select a bank that supports ABA practice needs - consider options with no monthly fees and remote deposit",
        "estimated_time": "1 hour (research)",
        "cost": "Varies by bank",
        "required": true,
        "affiliate_option": true
      },
      {
        "id": "fl_bank_4",
        "title": "Open business checking account",
        "description": "Visit branch or complete online application with your documents",
        "estimated_time": "1-2 hours",
        "cost": "$0-$100 initial deposit",
        "required": true
      }
    ],
    "tips": [
      "Keep personal and business finances completely separate",
      "Look for banks with healthcare-specific features",
      "Consider a business credit card for expense tracking"
    ]
  }',
  '{
    "novo": {
      "url": "https://www.novo.co/?ref=buildaba",
      "description": "Free business banking designed for small businesses - no monthly fees",
      "commission_type": "Per signup",
      "estimated_commission": "$150-$200"
    },
    "mercury": {
      "url": "https://mercury.com/?ref=buildaba",
      "description": "Modern business banking with excellent integrations",
      "commission_type": "Per qualified signup",
      "estimated_commission": "$200+"
    }
  }',
  'free',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- Florida Business Insurance Content
-- ============================================
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  affiliate_links,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_os',
  'practice_launch',
  'insurance',
  'Florida BCBA Practice Insurance Guide',
  '{
    "steps": [
      {
        "id": "fl_ins_1",
        "title": "Obtain Professional Liability Insurance",
        "description": "Secure malpractice insurance specifically for BCBAs providing ABA services",
        "estimated_time": "1-2 hours",
        "cost": "$500-$1,500/year",
        "coverage": "$1M per occurrence / $3M aggregate minimum",
        "required": true,
        "affiliate_option": true
      },
      {
        "id": "fl_ins_2",
        "title": "Get General Liability Insurance",
        "description": "Protects against claims of bodily injury or property damage",
        "estimated_time": "1 hour",
        "cost": "$400-$800/year",
        "coverage": "$1M per occurrence / $2M aggregate",
        "required": true,
        "affiliate_option": true
      },
      {
        "id": "fl_ins_3",
        "title": "Consider Business Property Insurance",
        "description": "Covers office equipment, furniture, and materials",
        "estimated_time": "30 minutes",
        "cost": "$300-$600/year",
        "required": false
      },
      {
        "id": "fl_ins_4",
        "title": "Cyber Liability Insurance (if storing PHI)",
        "description": "Protects against data breaches and HIPAA violations",
        "estimated_time": "30 minutes",
        "cost": "$500-$1,000/year",
        "required": false
      }
    ],
    "providers": [
      {
        "name": "CPH & Associates",
        "specialty": "Healthcare professionals",
        "url": "https://www.cphins.com"
      },
      {
        "name": "HPSO",
        "specialty": "Allied health professionals",
        "url": "https://www.hpso.com"
      },
      {
        "name": "The Hartford",
        "specialty": "Small business coverage",
        "url": "https://www.thehartford.com"
      }
    ]
  }',
  '{
    "hiscox": {
      "url": "https://www.hiscox.com/small-business-insurance?ref=buildaba",
      "description": "Comprehensive small business insurance packages",
      "commission_type": "Per policy",
      "estimated_commission": "$75-$150"
    },
    "embroker": {
      "url": "https://www.embroker.com/?ref=buildaba",
      "description": "Digital insurance for professionals and small businesses",
      "commission_type": "Per policy",
      "estimated_commission": "$100+"
    }
  }',
  'free',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- Florida BCBA Licensing Content
-- ============================================
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  affiliate_links,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_os',
  'practice_launch',
  'licensing',
  'Florida BCBA Licensure Requirements',
  '{
    "steps": [
      {
        "id": "fl_lic_1",
        "title": "Verify active BCBA certification",
        "description": "Ensure your BACB certification is current and in good standing",
        "url": "https://www.bacb.com",
        "estimated_time": "5 minutes",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_lic_2",
        "title": "Complete Florida jurisprudence exam",
        "description": "Pass the state-specific laws and ethics exam",
        "url": "https://floridasaba.org",
        "estimated_time": "2-4 hours study + 1 hour exam",
        "cost": "Included in application",
        "required": true
      },
      {
        "id": "fl_lic_3",
        "title": "Submit license application",
        "description": "Apply through the Florida Board of Applied Behavior Analysis",
        "url": "https://floridasaba.org/licensing/",
        "estimated_time": "1 hour",
        "cost": "$155 application fee",
        "required": true
      },
      {
        "id": "fl_lic_4",
        "title": "Complete background check",
        "description": "Submit fingerprints for FBI/FDLE background screening",
        "estimated_time": "1 hour + processing",
        "cost": "$75-$100",
        "required": true
      },
      {
        "id": "fl_lic_5",
        "title": "Receive license approval",
        "description": "Wait for board review and approval (typically 4-6 weeks)",
        "estimated_time": "4-6 weeks",
        "cost": "$0",
        "required": true
      }
    ],
    "renewal": {
      "frequency": "Every 2 years",
      "fee": "$155",
      "ceu_requirements": "32 CEUs including 2 in medical error prevention",
      "deadline": "Your birth month in even or odd years based on birth year"
    },
    "resources": [
      {
        "name": "Florida Board of ABA",
        "url": "https://floridasaba.org",
        "description": "Official licensing board website"
      }
    ]
  }',
  '{}',
  'free',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- Florida Telehealth Compliance Content
-- ============================================
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  affiliate_links,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_os',
  'practice_launch',
  'telehealth',
  'Florida Telehealth Compliance Guide',
  '{
    "steps": [
      {
        "id": "fl_tele_1",
        "title": "Use HIPAA-compliant platform",
        "description": "Select a telehealth platform with BAA (Business Associate Agreement) and end-to-end encryption",
        "estimated_time": "2 hours research",
        "cost": "$20-$100/month",
        "required": true
      },
      {
        "id": "fl_tele_2",
        "title": "Obtain informed consent",
        "description": "Get written consent from clients for telehealth services including limitations and risks",
        "estimated_time": "30 minutes",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_tele_3",
        "title": "Verify client location",
        "description": "Document client location at each session to ensure compliance with Florida regulations",
        "estimated_time": "5 minutes per session",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_tele_4",
        "title": "Maintain secure records",
        "description": "Store session recordings and notes in HIPAA-compliant systems",
        "estimated_time": "Ongoing",
        "cost": "Varies",
        "required": true
      }
    ],
    "requirements": {
      "platform_features": [
        "HIPAA compliance",
        "End-to-end encryption",
        "Secure data storage",
        "Business Associate Agreement"
      ],
      "documentation": [
        "Client consent forms",
        "Session notes",
        "Platform security documentation"
      ]
    },
    "interstate_practice": {
      "warning": "Providing services to clients in other states requires licensure in those states",
      "verify_requirements": "Check each state''s BCBA licensing board before providing interstate services"
    }
  }',
  '{}',
  'free',
  5,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;
