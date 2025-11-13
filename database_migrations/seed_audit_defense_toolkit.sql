-- Seed: Audit Defense Toolkit (All 6 Sections - PAID TIER)
-- Run this AFTER extend_compliance_hierarchy.sql

-- ============================================
-- SECTION 1: Payer & Credentialing Kit (PAID)
-- ============================================

-- 1.1: Insurance Credentialing Roadmap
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
  'audit_defense_toolkit',
  'payer_credentialing',
  'credentialing_roadmap',
  'Insurance Credentialing Roadmap',
  '{
    "steps": [
      {
        "id": "fl_cred_1",
        "title": "Complete CAQH ProView profile",
        "description": "Register and fully complete your provider profile with all required documentation",
        "url": "https://proview.caqh.org",
        "estimated_time": "2-3 hours",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_cred_2",
        "title": "Apply for NPI number",
        "description": "Obtain National Provider Identifier from NPPES",
        "url": "https://nppes.cms.hhs.gov",
        "estimated_time": "30 minutes",
        "cost": "$0",
        "required": true
      },
      {
        "id": "fl_cred_3",
        "title": "Submit initial credentialing applications",
        "description": "Apply to 3-5 top payers in your area (processing takes 90-180 days)",
        "estimated_time": "4-6 hours",
        "required": true
      },
      {
        "id": "fl_cred_4",
        "title": "Follow up on pending applications",
        "description": "Contact payers monthly for status updates and missing information",
        "estimated_time": "30 min/month",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 1.2: Payer & Panel Tracker Sheet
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
  'audit_defense_toolkit',
  'payer_credentialing',
  'panel_tracker',
  'Payer & Panel Tracker Sheet',
  '{
    "steps": [
      {
        "id": "fl_track_1",
        "title": "Download panel tracker spreadsheet template",
        "description": "Track payer name, application date, status, effective date, and re-credentialing due date",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_track_2",
        "title": "Set up re-credentialing reminders",
        "description": "Most payers require re-credentialing every 3 years - set calendar alerts 6 months in advance",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_track_3",
        "title": "Document all payer communications",
        "description": "Save emails, phone call notes, and status updates in tracker",
        "estimated_time": "Ongoing",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 1.3: Contract Red-Flag Checklist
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
  'audit_defense_toolkit',
  'payer_credentialing',
  'contract_red_flags',
  'Contract Red-Flag Checklist',
  '{
    "steps": [
      {
        "id": "fl_contract_1",
        "title": "Review clawback and recoupment clauses",
        "description": "Identify provisions allowing payer to reclaim payments and set lookback periods",
        "estimated_time": "1 hour per contract",
        "required": true
      },
      {
        "id": "fl_contract_2",
        "title": "Check unilateral rate change provisions",
        "description": "Flag contracts allowing payers to reduce rates without your consent",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_contract_3",
        "title": "Document documentation requirements",
        "description": "Note specific medical necessity, progress note, and authorization requirements per payer",
        "estimated_time": "45 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 1.4: Fee Schedule Benchmarking Sheet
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
  'audit_defense_toolkit',
  'payer_credentialing',
  'fee_benchmarking',
  'Fee Schedule Benchmarking Sheet',
  '{
    "steps": [
      {
        "id": "fl_fee_1",
        "title": "Research Florida Medicaid ABA reimbursement rates",
        "description": "Download current fee schedules for CPT codes 97151, 97152, 97153, 97155, 97156",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_fee_2",
        "title": "Compare contracted rates to Medicare benchmarks",
        "description": "Medicare rates typically serve as baseline for private payer negotiations",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_fee_3",
        "title": "Document rate negotiation outcomes",
        "description": "Track which payers accepted your rate proposals vs their standard fee schedule",
        "estimated_time": "15 minutes per contract",
        "required": true
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 2: Medicaid & Insurance Audit Prep Kit (PAID)
-- ============================================

-- 2.1: Medicaid Audit Preparation Checklist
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
  'audit_defense_toolkit',
  'medicaid_audit_prep',
  'audit_checklist',
  'Medicaid Audit Preparation Checklist (5-Year Lookback)',
  '{
    "steps": [
      {
        "id": "fl_audit_1",
        "title": "Gather all claims documentation for 5-year period",
        "description": "Collect treatment authorizations, progress notes, and supporting documentation for every claim",
        "estimated_time": "4-8 hours",
        "required": true
      },
      {
        "id": "fl_audit_2",
        "title": "Verify medical necessity documentation",
        "description": "Ensure each claim has corresponding assessment, treatment plan, and progress notes",
        "estimated_time": "2-4 hours",
        "required": true
      },
      {
        "id": "fl_audit_3",
        "title": "Check for signature and credential compliance",
        "description": "Verify all notes are signed by properly credentialed providers",
        "estimated_time": "2 hours",
        "required": true
      },
      {
        "id": "fl_audit_4",
        "title": "Create audit-ready file organization",
        "description": "Organize records by client, date of service, and claim number for quick retrieval",
        "estimated_time": "3 hours",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 2.2: Claims Documentation Index Template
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
  'audit_defense_toolkit',
  'medicaid_audit_prep',
  'documentation_index',
  'Claims Documentation Index Template',
  '{
    "steps": [
      {
        "id": "fl_index_1",
        "title": "Download claims-to-documentation mapping template",
        "description": "Spreadsheet linking each claim to treatment notes and authorization numbers",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_index_2",
        "title": "Map high-dollar claims to supporting documentation",
        "description": "Prioritize organizing documentation for claims over $1,000",
        "estimated_time": "2 hours",
        "required": true
      },
      {
        "id": "fl_index_3",
        "title": "Identify and address documentation gaps",
        "description": "Flag any claims missing required documentation and create remediation plan",
        "estimated_time": "1-2 hours",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 2.3: Quarterly Self-Audit Checklist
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
  'audit_defense_toolkit',
  'medicaid_audit_prep',
  'self_audit',
  'Quarterly Self-Audit Checklist',
  '{
    "steps": [
      {
        "id": "fl_self_1",
        "title": "Select random sample of 10-20 charts",
        "description": "Use random number generator to select statistically valid sample",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_self_2",
        "title": "Review sample for common audit triggers",
        "description": "Check for missing signatures, incomplete notes, unbilled services, coding errors",
        "estimated_time": "2-3 hours",
        "required": true
      },
      {
        "id": "fl_self_3",
        "title": "Document findings and create corrective action plan",
        "description": "Log errors found and implement staff training or process improvements",
        "estimated_time": "1 hour",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 2.4: Audit Response Letter Templates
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
  'audit_defense_toolkit',
  'medicaid_audit_prep',
  'response_templates',
  'Audit Response Letter Templates',
  '{
    "steps": [
      {
        "id": "fl_response_1",
        "title": "Download initial records request response template",
        "description": "Professional cover letter for submitting requested documentation",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_response_2",
        "title": "Review response timeline requirements",
        "description": "Most audits require response within 30 days - set calendar reminders",
        "estimated_time": "10 minutes",
        "required": true
      },
      {
        "id": "fl_response_3",
        "title": "Prepare appeal letter template",
        "description": "Template for challenging adverse audit findings with supporting documentation",
        "estimated_time": "30 minutes",
        "required": false
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 3: Clinical Documentation Standards Pack (PAID)
-- ============================================

-- 3.1: Assessment & Treatment Plan Templates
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
  'audit_defense_toolkit',
  'clinical_documentation',
  'assessment_templates',
  'Assessment & Treatment Plan Templates (Payer-Ready)',
  '{
    "steps": [
      {
        "id": "fl_assess_1",
        "title": "Download initial assessment template",
        "description": "Comprehensive assessment with sections payers and auditors expect to see",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_assess_2",
        "title": "Download treatment plan template",
        "description": "Goal-based treatment plan with measurable objectives and timelines",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_assess_3",
        "title": "Complete sample assessment and plan",
        "description": "Practice completing templates with a mock case to ensure comfort",
        "estimated_time": "2 hours",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 3.2: Progress Note Templates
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
  'audit_defense_toolkit',
  'clinical_documentation',
  'progress_notes',
  'Progress Note Templates (ABA-Aligned)',
  '{
    "steps": [
      {
        "id": "fl_progress_1",
        "title": "Choose SOAP or ABA-specific note format",
        "description": "Select format that matches your payer requirements",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_progress_2",
        "title": "Set up billing code integration",
        "description": "Link units and CPT codes to session activities in your note template",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_progress_3",
        "title": "Create standardized language library",
        "description": "Build templates for common interventions, behaviors, and progress descriptions",
        "estimated_time": "2 hours",
        "required": false
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 3.3: Medical Necessity Justification Guide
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
  'audit_defense_toolkit',
  'clinical_documentation',
  'medical_necessity',
  'Medical Necessity Justification Guide',
  '{
    "steps": [
      {
        "id": "fl_med_1",
        "title": "Learn the 4 pillars of medical necessity",
        "description": "Appropriate, reasonable, necessary, evidence-based - document all four",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_med_2",
        "title": "Link interventions to diagnostic criteria",
        "description": "Show how each treatment target relates to autism diagnosis and functional impairment",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_med_3",
        "title": "Document ongoing progress monitoring",
        "description": "Regular data collection and progress updates justify continued services",
        "estimated_time": "Ongoing",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 3.4: Outcome & Data Collection Templates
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
  'audit_defense_toolkit',
  'clinical_documentation',
  'data_collection',
  'Outcome & Data Collection Templates',
  '{
    "steps": [
      {
        "id": "fl_data_1",
        "title": "Download behavior data sheet templates",
        "description": "Frequency, duration, interval recording sheets aligned with your treatment goals",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_data_2",
        "title": "Set up outcome measurement schedule",
        "description": "Plan quarterly outcome assessments (e.g., VB-MAPP, ABLLS-R)",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_data_3",
        "title": "Create progress graph templates",
        "description": "Visual data displays that demonstrate treatment effectiveness",
        "estimated_time": "45 minutes",
        "required": false
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 4: Supervision Risk Management Pack (PAID)
-- ============================================

-- 4.1: Supervision Documentation System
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
  'audit_defense_toolkit',
  'supervision_risk',
  'supervision_documentation',
  'Supervision Documentation System',
  '{
    "steps": [
      {
        "id": "fl_sup_doc_1",
        "title": "Set up monthly supervision log template",
        "description": "Track hours, activities, competencies addressed per BACB requirements",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_sup_doc_2",
        "title": "Create supervision summary template",
        "description": "Quarterly progress summaries documenting supervisee development",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_sup_doc_3",
        "title": "Download BACB verification forms",
        "description": "M-FVF and F-FVF forms for experience documentation",
        "url": "https://www.bacb.com/supervision/",
        "estimated_time": "15 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 4.2: Supervisor–Supervisee Agreement Template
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
  'audit_defense_toolkit',
  'supervision_risk',
  'supervision_agreement',
  'Supervisor–Supervisee Agreement Template',
  '{
    "steps": [
      {
        "id": "fl_sup_agree_1",
        "title": "Download supervision contract template",
        "description": "Agreement covering expectations, scope, boundaries, documentation requirements",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_sup_agree_2",
        "title": "Define supervision schedule and format",
        "description": "Specify individual vs group supervision, meeting frequency, observation requirements",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_sup_agree_3",
        "title": "Set performance and termination criteria",
        "description": "Clear standards for successful completion or early termination of supervision",
        "estimated_time": "30 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 4.3: Fieldwork Tracker Spreadsheet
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
  'audit_defense_toolkit',
  'supervision_risk',
  'fieldwork_tracker',
  'Fieldwork Tracker Spreadsheet',
  '{
    "steps": [
      {
        "id": "fl_field_1",
        "title": "Download fieldwork hours tracker",
        "description": "Log unrestricted vs restricted hours, activities, supervision minutes",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_field_2",
        "title": "Set up automated hour calculations",
        "description": "Spreadsheet auto-calculates progress toward 1,500 or 2,000 hour requirement",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_field_3",
        "title": "Create activity category tracking",
        "description": "Track proportion of hours in assessment, treatment, consultation, etc.",
        "estimated_time": "30 minutes",
        "required": false
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 4.4: Supervision Competency Rubric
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
  'audit_defense_toolkit',
  'supervision_risk',
  'competency_rubric',
  'Supervision Competency Rubric',
  '{
    "steps": [
      {
        "id": "fl_comp_1",
        "title": "Download BACB task list-aligned rubric",
        "description": "Structured evaluation tool for supervisee skills across all task list areas",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_comp_2",
        "title": "Conduct baseline competency assessment",
        "description": "Complete initial evaluation within first month of supervision",
        "estimated_time": "2 hours",
        "required": true
      },
      {
        "id": "fl_comp_3",
        "title": "Schedule quarterly competency reviews",
        "description": "Re-evaluate competencies every 3 months and document progress",
        "estimated_time": "1 hour per review",
        "required": true
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 5: Staff & RBT Compliance Pack (PAID)
-- ============================================

-- 5.1: RBT Hiring & Staffing Guide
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
  'audit_defense_toolkit',
  'staff_rbt_compliance',
  'hiring_guide',
  'RBT Hiring & Staffing Guide',
  '{
    "steps": [
      {
        "id": "fl_hire_1",
        "title": "Download RBT job description templates",
        "description": "Pre-written job postings with key responsibilities and requirements",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_hire_2",
        "title": "Review Florida RBT compensation benchmarks",
        "description": "Current market rates and benefit packages to stay competitive",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_hire_3",
        "title": "Identify RBT sourcing channels",
        "description": "Job boards, university programs, and networking groups for recruitment",
        "estimated_time": "1 hour",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 5.2: Personnel File Checklist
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
  'audit_defense_toolkit',
  'staff_rbt_compliance',
  'personnel_files',
  'Personnel File Checklist',
  '{
    "steps": [
      {
        "id": "fl_file_1",
        "title": "Set up personnel file folder structure",
        "description": "Organize by employee with sections: Hiring, Credentials, Training, Evaluations, Termination",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_file_2",
        "title": "Create new hire documentation checklist",
        "description": "I-9, W-4, background check, RBT certification, competency assessment",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_file_3",
        "title": "Set up credential expiration tracking",
        "description": "Calendar reminders for RBT recertification, background checks, CPR certification",
        "estimated_time": "30 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 5.3: Training & Competency Checklist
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
  'audit_defense_toolkit',
  'staff_rbt_compliance',
  'training_competency',
  'Training & Competency Checklist',
  '{
    "steps": [
      {
        "id": "fl_train_1",
        "title": "Document required initial trainings",
        "description": "HIPAA, safety, client rights, behavior support procedures, data collection",
        "estimated_time": "4-8 hours per new hire",
        "required": true
      },
      {
        "id": "fl_train_2",
        "title": "Conduct competency-based assessments",
        "description": "Observed role-plays and skill checks before independent client work",
        "estimated_time": "2-4 hours",
        "required": true
      },
      {
        "id": "fl_train_3",
        "title": "Track ongoing training completion",
        "description": "Annual refresher trainings and CEU tracking system",
        "estimated_time": "30 min/employee/year",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 5.4: Delegation & Task List Template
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
  'audit_defense_toolkit',
  'staff_rbt_compliance',
  'delegation_tasks',
  'Delegation & Task List Template',
  '{
    "steps": [
      {
        "id": "fl_delegate_1",
        "title": "Map RBT scope of competence",
        "description": "Document what RBTs can do independently vs under supervision",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_delegate_2",
        "title": "Create practice-specific task assignments",
        "description": "List allowed activities for RBTs in your practice with supervision requirements",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_delegate_3",
        "title": "Review prohibited activities",
        "description": "Clearly document tasks RBTs cannot perform (assessment, diagnosis, treatment planning)",
        "estimated_time": "30 minutes",
        "required": true
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- ============================================
-- SECTION 6: Incident & Complaint Response Pack (PAID)
-- ============================================

-- 6.1: Incident Report Template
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
  'audit_defense_toolkit',
  'incident_complaint',
  'incident_reports',
  'Incident Report Template',
  '{
    "steps": [
      {
        "id": "fl_incident_1",
        "title": "Download incident report form",
        "description": "Standard form for safety events, near misses, boundary issues, client injuries",
        "estimated_time": "15 minutes",
        "required": true
      },
      {
        "id": "fl_incident_2",
        "title": "Train staff on incident reporting",
        "description": "All staff must know when and how to file incident reports",
        "estimated_time": "1 hour",
        "required": true
      },
      {
        "id": "fl_incident_3",
        "title": "Create incident review process",
        "description": "Monthly review of all incidents to identify patterns and prevention strategies",
        "estimated_time": "30 min/month",
        "required": true
      }
    ]
  }',
  'paid',
  1,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 6.2: Complaint & Grievance Handling SOP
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
  'audit_defense_toolkit',
  'incident_complaint',
  'complaint_handling',
  'Complaint & Grievance Handling SOP',
  '{
    "steps": [
      {
        "id": "fl_complaint_1",
        "title": "Download complaint intake and tracking form",
        "description": "Standardized process for receiving, documenting, and resolving complaints",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_complaint_2",
        "title": "Define complaint resolution timelines",
        "description": "Set response timeframes (24 hours acknowledgment, 7 days investigation, 14 days resolution)",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_complaint_3",
        "title": "Create complaint documentation system",
        "description": "Secure storage of all complaints, investigations, and resolutions",
        "estimated_time": "1 hour",
        "required": true
      }
    ]
  }',
  'paid',
  2,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 6.3: Board/BACB Investigation Prep Checklist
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
  'audit_defense_toolkit',
  'incident_complaint',
  'investigation_prep',
  'Board/BACB Investigation Prep Checklist',
  '{
    "steps": [
      {
        "id": "fl_invest_1",
        "title": "Gather all relevant client records",
        "description": "If contacted by board/BACB, immediately secure all documentation related to the case",
        "estimated_time": "2-4 hours",
        "required": true
      },
      {
        "id": "fl_invest_2",
        "title": "Document your compliance with standards",
        "description": "Create timeline of services, supervision provided, ethical decision-making",
        "estimated_time": "3-5 hours",
        "required": true
      },
      {
        "id": "fl_invest_3",
        "title": "Consult with attorney or BACB specialist",
        "description": "Seek professional guidance before submitting response to investigation",
        "estimated_time": "1-2 hours",
        "cost": "$300-$500/hour",
        "required": true
      }
    ]
  }',
  'paid',
  3,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;

-- 6.4: Post-Incident Review Worksheet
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
  'audit_defense_toolkit',
  'incident_complaint',
  'post_incident_review',
  'Post-Incident Review Worksheet',
  '{
    "steps": [
      {
        "id": "fl_review_1",
        "title": "Download post-incident debrief template",
        "description": "Structured worksheet for analyzing what happened, why, and how to prevent recurrence",
        "estimated_time": "30 minutes",
        "required": true
      },
      {
        "id": "fl_review_2",
        "title": "Conduct team debrief after major incidents",
        "description": "Involve all relevant staff in reviewing incident and identifying process improvements",
        "estimated_time": "1-2 hours",
        "required": true
      },
      {
        "id": "fl_review_3",
        "title": "Update policies based on incident learnings",
        "description": "Revise procedures, training, or supervision practices to prevent similar incidents",
        "estimated_time": "1-3 hours",
        "required": true
      }
    ]
  }',
  'paid',
  4,
  CURRENT_DATE
) ON CONFLICT (state, system, section, category, content_version) DO NOTHING;
