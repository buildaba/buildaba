-- Seed: Compliance Operating System (Sections 2-5)
-- Section 1 (Practice Launch) already exists from previous migration
-- Run this AFTER extend_compliance_hierarchy.sql

-- ============================================
-- SECTION 2: Scope & Ethics Guardrails Pack (PAID)
-- ============================================

-- 2.1: Clinical vs Non-Clinical Boundaries Guide
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'scope_ethics',
  'clinical_boundaries',
  'Clinical vs Non-Clinical Boundaries Guide',
  '{
    "steps": [
      {
        "id": "fl_bound_1",
        "title": "Review BACB Ethics Code Section 2.09 - Treatment vs Education",
        "description": "Understand the line between clinical treatment (requires HIPAA, supervision) and educational consulting (can be on Skool)",
        "url": "https://www.bacb.com/ethics-code/",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_bound_2",
        "title": "Map your 6 tracks to clinical vs non-clinical categories",
        "description": "Classify each revenue track: Parent Coaching, OBM, Professional Development, Supervision, Telehealth, Assessment Services",
        "estimated_time": "45 minutes",
        "required": true
      },
      {
        "id": "fl_bound_3",
        "title": "Identify HIPAA trigger points per track",
        "description": "Document when HIPAA applies for each track based on PHI handling",
        "estimated_time": "30 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 2.2: Track-Specific Ethics One-Pagers
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'scope_ethics',
  'track_ethics',
  'Track-Specific Ethics One-Pagers',
  '{
    "steps": [
      {
        "id": "fl_ethics_1",
        "title": "Download Parent Coaching ethics reference",
        "description": "Common traps: multiple relationships, scope creep into treatment, boundary violations",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_ethics_2",
        "title": "Download OBM ethics reference",
        "description": "Common traps: dual relationships with staff, consulting vs treatment confusion",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_ethics_3",
        "title": "Download Supervision ethics reference",
        "description": "Common traps: inadequate oversight, conflicts of interest, documentation gaps",
        "estimated_time": "15 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 2.3: Marketing & Testimonials Compliance Guide
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'scope_ethics',
  'marketing_compliance',
  'Marketing & Testimonials Compliance Guide',
  '{
    "steps": [
      {
        "id": "fl_market_1",
        "title": "Review BACB advertising requirements (Section 8.03)",
        "description": "Understand what claims you can/cannot make about ABA services and outcomes",
        "url": "https://www.bacb.com/ethics-code/",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_market_2",
        "title": "Create compliant testimonial collection process",
        "description": "Set up consent forms, anonymization rules, and approval workflow for client stories",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_market_3",
        "title": "Draft required disclaimer language",
        "description": "Create standard disclaimers for social media, website, and marketing materials",
        "estimated_time": "30 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 3: Client Agreements & Money Systems Pack (PAID)
-- ============================================

-- 3.1: Service Agreement Templates (6 Tracks)
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'client_agreements',
  'service_agreements',
  'Service Agreement Templates (6 Tracks)',
  '{
    "steps": [
      {
        "id": "fl_agree_1",
        "title": "Download Parent Coaching service agreement template",
        "description": "Editable contract with BACB 5.06 disclaimers, scope, boundaries, cancellation terms",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_agree_2",
        "title": "Download OBM consulting agreement template",
        "description": "Contract for organizational behavior management services",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_agree_3",
        "title": "Download Supervision agreement template",
        "description": "BACB-compliant supervision contract with fieldwork requirements",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_agree_4",
        "title": "Customize templates for your practice",
        "description": "Add your practice details, rates, and specific policies",
        "estimated_time": "2 hours",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 3.2: Client Billing & Financial Policy Template
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'client_agreements',
  'billing_policy',
  'Client Billing & Financial Policy Template',
  '{
    "steps": [
      {
        "id": "fl_bill_1",
        "title": "Set up late cancellation and no-show policy",
        "description": "Define timelines (24/48 hours), fees, and exceptions",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_bill_2",
        "title": "Create refund and payment terms",
        "description": "Document refund eligibility, payment methods, and card-on-file requirements",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_bill_3",
        "title": "Implement sliding scale or payment plan options",
        "description": "If offering financial assistance, create clear qualification criteria",
        "estimated_time": "45 minutes",
        "required": false
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 3.3: Payment Workflow SOP
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'client_agreements',
  'payment_workflow',
  'Payment Workflow SOP',
  '{
    "steps": [
      {
        "id": "fl_pay_1",
        "title": "Set up invoicing system and templates",
        "description": "Choose platform (Wave, QuickBooks, FreshBooks) and create standard invoice template",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_pay_2",
        "title": "Create failed payment handling procedure",
        "description": "Document steps for declined cards, collections, and service suspension",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_pay_3",
        "title": "Implement receipt and documentation system",
        "description": "Automate receipt generation and payment tracking",
        "estimated_time": "45 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 3.4: Funding Model Decision Kit
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'client_agreements',
  'funding_model',
  'Funding Model Decision Kit',
  '{
    "steps": [
      {
        "id": "fl_fund_1",
        "title": "Complete cash-pay vs insurance decision worksheet",
        "description": "Evaluate pros/cons, revenue predictability, admin burden for each model",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_fund_2",
        "title": "Review hybrid model options",
        "description": "Explore accepting insurance for some services, cash-pay for others",
        "estimated_time": "30 minutes",
        "required": false
      },
      {
        "id": "fl_fund_3",
        "title": "Document your initial funding decision",
        "description": "Record chosen model with rationale and plan for review in 6-12 months",
        "estimated_time": "15 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 4: HIPAA-Ready Operations Kit (PAID)
-- ============================================

-- 4.1: HIPAA Applicability Decision Tree
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'hipaa_operations',
  'hipaa_applicability',
  'HIPAA Applicability Decision Tree',
  '{
    "steps": [
      {
        "id": "fl_hipaa_1",
        "title": "Determine if you are a Covered Entity",
        "description": "Complete decision tree: billing insurance OR electronically transmitting PHI = Covered Entity",
        "estimated_time": "20 minutes",
        "required": true
      },
      {
        "id": "fl_hipaa_2",
        "title": "Map HIPAA requirements to each track",
        "description": "Document which services trigger HIPAA compliance per revenue track",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_hipaa_3",
        "title": "Identify Business Associates",
        "description": "List all vendors who handle PHI (EHR, billing, email) requiring BAAs",
        "estimated_time": "30 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 4.2: HIPAA-Ready Tech Stack Blueprint
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'hipaa_operations',
  'tech_stack',
  'HIPAA-Ready Tech Stack Blueprint',
  '{
    "steps": [
      {
        "id": "fl_tech_1",
        "title": "Set up HIPAA-compliant email (Google Workspace with BAA)",
        "description": "Enable Google Workspace Business and sign BAA",
        "url": "https://workspace.google.com/terms/hipaa_baa.html",
        "estimated_time": "1 hour",
        "cost": "$12/user/month",
        "required": true
      },
      {
        "id": "fl_tech_2",
        "title": "Choose HIPAA-compliant EHR or practice management system",
        "description": "Evaluate options: SimplePractice, TherapyNotes, CentralReach",
        "estimated_time": "2 hours",
        "cost": "$30-$100/month",
        "required": true
      },
      {
        "id": "fl_tech_3",
        "title": "Sign Business Associate Agreements (BAAs)",
        "description": "Collect BAAs from all vendors handling PHI",
        "estimated_time": "1 hour",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 4.3: Minimal PHI Handling SOP
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'hipaa_operations',
  'phi_handling',
  'Minimal PHI Handling SOP',
  '{
    "steps": [
      {
        "id": "fl_phi_1",
        "title": "Create client intake PHI collection procedure",
        "description": "Define what PHI to collect, where to store, and how to transmit securely",
        "estimated_time": "45 minutes",
        "required": true
      },
      {
        "id": "fl_phi_2",
        "title": "Implement secure PHI storage system",
        "description": "Set up encrypted storage and access controls for client records",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_phi_3",
        "title": "Document PHI sharing and export procedures",
        "description": "Create process for records requests, referrals, and data portability",
        "estimated_time": "30 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 4.4: Breach Triage Checklist
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'hipaa_operations',
  'breach_triage',
  'Breach Triage Checklist',
  '{
    "steps": [
      {
        "id": "fl_breach_1",
        "title": "Download breach incident response template",
        "description": "Step-by-step checklist for laptop theft, email mis-sent, or data exposure",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_breach_2",
        "title": "Identify notification requirements",
        "description": "Understand when to notify clients, HHS, and media (500+ affected individuals)",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_breach_3",
        "title": "Create breach prevention checklist",
        "description": "Implement safeguards: encryption, access logs, training",
        "estimated_time": "1 hour",
        "required": true
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 5: Records & Retention Basics Pack (PAID)
-- ============================================

-- 5.1: Record Retention Schedule Cheat Sheet
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'records_retention',
  'retention_schedule',
  'Record Retention Schedule Cheat Sheet',
  '{
    "steps": [
      {
        "id": "fl_retain_1",
        "title": "Review Florida record retention requirements",
        "description": "Clinical records: 7 years (adults), minors until age 25; Non-clinical: 3-5 years",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_retain_2",
        "title": "Set up calendar reminders for record destruction",
        "description": "Schedule annual review of records eligible for secure disposal",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_retain_3",
        "title": "Document supervision and HR record retention",
        "description": "Supervision logs: 7 years post-completion; Employee files: 3 years post-termination",
        "estimated_time": "20 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 5.2: Folder Structure & File Naming SOP
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'records_retention',
  'folder_structure',
  'Folder Structure & File Naming SOP',
  '{
    "steps": [
      {
        "id": "fl_folder_1",
        "title": "Implement standard folder structure template",
        "description": "Organize by: Active Clients / Inactive Clients / Business Operations / Supervision",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_folder_2",
        "title": "Create file naming conventions",
        "description": "Standard format: YYYY-MM-DD_ClientInitials_DocumentType (e.g., 2024-01-15_JS_AssessmentReport)",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_folder_3",
        "title": "Set up automated backup system",
        "description": "Configure daily cloud backups with encryption",
        "estimated_time": "1 hour",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 5.3: Core Documentation Minimums Checklist
INSERT INTO compliance_content (
  state,
  system,
  section,
  category,
  title,
  content_json,
  tier_requirement,
  display_order,
  last_verified_date
) VALUES (
  'FL',
  'compliance_operating_system',
  'records_retention',
  'documentation_minimums',
  'Core Documentation Minimums Checklist',
  '{
    "steps": [
      {
        "id": "fl_doc_1",
        "title": "Define minimum documentation for clinical services",
        "description": "Assessment, treatment plan, progress notes, discharge summary",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_doc_2",
        "title": "Define minimum documentation for non-clinical coaching",
        "description": "Service agreement, session summaries, billing records",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_doc_3",
        "title": "Create supervision documentation templates",
        "description": "Monthly supervision logs, fieldwork verification, competency assessments",
        "estimated_time": "45 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;
