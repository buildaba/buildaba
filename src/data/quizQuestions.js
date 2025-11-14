export const quizQuestions = [
  {
    id: 1,
    question: 'Are you a Board Certified Behavior Analyst (BCBA)?',
    type: 'single',
    qualifier: true,
    options: [
      { 
        text: 'Yes, I\'m BCBA certified', 
        subtext: 'You have your BCBA certification',
        value: 'bcba_certified', 
        scores: {},
        routeTo: 'continue'
      },
      { 
        text: 'Not yet, but I\'m studying for the exam', 
        subtext: 'BCBA candidate in training',
        value: 'bcba_candidate', 
        scores: {},
        routeTo: 'continue'
      },
      { 
        text: 'No, I\'m not pursuing BCBA certification', 
        subtext: 'Not on the BCBA certification path',
        value: 'not_bcba', 
        scores: {},
        routeTo: 'community'
      }
    ]
  },
  {
    id: 2,
    question: 'What best describes your current work situation?',
    type: 'single',
    options: [
      { 
        text: 'Full-time employed (school, clinic, hospital, etc.)', 
        subtext: 'Working full-time for an organization',
        value: 'full_time_employed', 
        scores: { PC: 1, EDU: 1, SUP: 1 } 
      },
      { 
        text: 'Independent contractor/consultant', 
        subtext: 'Working independently for multiple clients',
        value: 'contractor', 
        scores: { SUP: 2, PC: 2, EDU: 1 } 
      },
      { 
        text: 'Running my own practice/business', 
        subtext: 'Already have your own practice',
        value: 'own_practice', 
        scores: { OBM: 3, TH: 2, AS: 2 } 
      },
      { 
        text: 'Between positions/career transition', 
        subtext: 'Currently in transition',
        value: 'transition', 
        scores: { PC: 2, EDU: 2, OBM: 1 } 
      },
      { 
        text: 'Other', 
        subtext: 'Different work arrangement',
        value: 'other', 
        scores: { PC: 1, EDU: 1, SUP: 1 } 
      }
    ]
  },
  {
    id: 3,
    question: 'Where are you in your BCBA journey?',
    type: 'single',
    qualifier: true,
    options: [
      { 
        text: 'Interested in exploring independent practice options', 
        subtext: 'Want to learn about possibilities',
        value: 'exploring_practice', 
        scores: { PC: 1, EDU: 1, OBM: 1, TH: 1, SUP: 1, AS: 1 },
        routeTo: 'continue'
      },
      { 
        text: 'Planning to launch my own practice within 12 months', 
        subtext: 'Actively preparing to start',
        value: 'planning_launch', 
        scores: { PC: 2, EDU: 2, OBM: 2, TH: 2, SUP: 2, AS: 2 },
        routeTo: 'continue'
      },
      { 
        text: 'Already running independent practice, want to grow/scale', 
        subtext: 'Actively serving clients and seeking growth',
        value: 'scaling_practice', 
        scores: { OBM: 3, TH: 3, AS: 3 },
        routeTo: 'continue'
      },
      { 
        text: 'Still figuring out my career path', 
        subtext: 'Exploring all options',
        value: 'figuring_out', 
        scores: { PC: 1, EDU: 1, SUP: 1 },
        routeTo: 'continue'
      },
      { 
        text: 'Happy in my current role, just want to connect with other BCBAs', 
        subtext: 'Not interested in starting a practice',
        value: 'community_only', 
        scores: {},
        routeTo: 'community'
      }
    ]
  },
  {
    id: 4,
    question: 'What state will you primarily practice in?',
    type: 'state_selector',
  },
  {
    id: 5,
    question: 'How many hours per week can you realistically commit to your BCBA business?',
    type: 'single',
    options: [
      { 
        text: 'Less than 5 hours/week', 
        subtext: 'Perfect for passive income strategies',
        value: '<5'
      },
      { 
        text: '5-10 hours/week', 
        subtext: 'Ideal for side hustle development',
        value: '5-10'
      },
      { 
        text: '10-20 hours/week', 
        subtext: 'Great for serious business building',
        value: '10-20'
      },
      { 
        text: '20-30 hours/week', 
        subtext: 'Nearly full-time dedication',
        value: '20-30'
      },
      { 
        text: '30+ hours/week', 
        subtext: 'Full-time entrepreneurial focus',
        value: '30+'
      }
    ]
  },
  {
    id: 6,
    question: 'What is your starting budget for launching your BCBA business?',
    type: 'single',
    options: [
      { 
        text: 'Minimal ($0-$500)', 
        subtext: 'Bootstrap with what you have',
        value: 'minimal'
      },
      { 
        text: 'Low ($500-$2,000)', 
        subtext: 'Willing to invest a bit',
        value: 'low'
      },
      { 
        text: 'Moderate ($2,000-$5,000)', 
        subtext: 'Serious initial investment',
        value: 'moderate'
      },
      { 
        text: 'Significant ($5,000-$15,000)', 
        subtext: 'Ready to invest properly',
        value: 'significant'
      },
      { 
        text: 'High ($15,000+)', 
        subtext: 'All-in commitment',
        value: 'high'
      }
    ]
  },
  {
    id: 7,
    question: 'What is your primary income goal?',
    type: 'single',
    options: [
      { 
        text: '$1,000-$3,000/month extra income', 
        subtext: 'Supplement your current income',
        value: 'extra'
      },
      { 
        text: '$3,000-$6,000/month', 
        subtext: 'Meaningful supplemental revenue',
        value: 'supplement'
      },
      { 
        text: '$6,000-$10,000/month', 
        subtext: 'Replace your current salary',
        value: 'replace'
      },
      { 
        text: '$10,000-$20,000/month', 
        subtext: 'Achieve significant growth',
        value: 'growth'
      },
      { 
        text: '$20,000+/month', 
        subtext: 'Build substantial wealth',
        value: 'substantial'
      }
    ]
  },
  {
    id: 8,
    question: 'What business elements do NOT work for you?',
    subQuestion: 'Select up to 3 options that best apply.',
    type: 'multiple',
    maxSelections: 3,
    options: [
      { 
        text: 'Insurance billing and reimbursement', 
        value: 'insurance', 
        impacts: { TH: -2, AS: -1 } 
      },
      { 
        text: 'Heavy regulatory and compliance requirements', 
        value: 'compliance', 
        impacts: { TH: -2, AS: -2 } 
      },
      { 
        text: 'Managing employees or contractors', 
        value: 'employees', 
        impacts: { OBM: -2, TH: -1 } 
      },
      { 
        text: 'Direct client work (prefer consulting)', 
        value: 'direct_clients', 
        impacts: { TH: -3, SUP: -2, AS: -2 } 
      },
      { 
        text: 'Sales and marketing to find clients', 
        value: 'marketing', 
        impacts: { PC: -1, EDU: -1 } 
      },
      { 
        text: 'Significant upfront investment', 
        value: 'investment', 
        impacts: { TH: -2, AS: -2, OBM: -2 } 
      },
      { 
        text: 'Ongoing continuing education requirements', 
        value: 'education', 
        impacts: { TH: -1, SUP: -1 } 
      }
    ]
  },
  {
    id: 9,
    question: 'What are your top challenges?',
    subQuestion: 'Select up to 3 options that best apply.',
    type: 'multiple',
    maxSelections: 3,
    options: [
      { 
        text: 'Finding a profitable niche/idea', 
        value: 'business_model', 
        boosts: { PC: 1, EDU: 1, OBM: 1 } 
      },
      { 
        text: 'Validating my idea with real clients', 
        value: 'validation', 
        boosts: { PC: 2, EDU: 2 } 
      },
      { 
        text: 'Getting my first paying clients', 
        value: 'first_clients', 
        boosts: { PC: 2, EDU: 2 } 
      },
      { 
        text: 'Scaling beyond initial clients', 
        value: 'scaling', 
        boosts: { OBM: 2, TH: 1 } 
      },
      { 
        text: 'Marketing and visibility', 
        value: 'marketing', 
        boosts: { PC: 1, EDU: 1 } 
      },
      { 
        text: 'Building systems and processes', 
        value: 'systems', 
        boosts: { OBM: 2, AS: 1 } 
      },
      { 
        text: 'Managing time and staying focused', 
        value: 'time_management', 
        boosts: { SUP: 1, PC: 1 } 
      }
    ]
  },
  {
    id: 10,
    question: 'What best describes your ABA experience level?',
    type: 'single',
    options: [
      { 
        text: 'New BCBA (0-2 years certified)', 
        subtext: 'Building your clinical foundation',
        value: 'new', 
        scores: { PC: 2, EDU: 2, SUP: 1 } 
      },
      { 
        text: 'Experienced BCBA (3-5 years)', 
        subtext: 'Established clinical expertise',
        value: 'experienced', 
        scores: { TH: 2, SUP: 2, AS: 2 } 
      },
      { 
        text: 'Senior BCBA (6-10 years)', 
        subtext: 'Deep clinical and leadership experience',
        value: 'senior', 
        scores: { TH: 3, SUP: 3, AS: 3, OBM: 2 } 
      },
      { 
        text: 'Veteran BCBA (10+ years)', 
        subtext: 'Extensive field expertise',
        value: 'veteran', 
        scores: { OBM: 3, SUP: 3, AS: 3 } 
      }
    ]
  },
  {
    id: 11,
    question: 'Who do you most want to help?',
    subQuestion: 'This helps us match you with the right client type and business model.',
    type: 'single',
    options: [
      { 
        text: 'Parents & families', 
        subtext: 'Direct consumer services to caregivers',
        value: 'parents'
      },
      { 
        text: 'Teachers & school leaders', 
        subtext: 'Professional development and systems consulting',
        value: 'educators'
      },
      { 
        text: 'Practice owners & clinic leaders', 
        subtext: 'Business operations and strategic consulting',
        value: 'practice_owners'
      },
      { 
        text: 'BCBA trainees & supervisees', 
        subtext: 'Mentorship and professional development',
        value: 'trainees'
      },
      { 
        text: 'Multiple groups / flexible', 
        subtext: 'Work across different client types',
        value: 'multiple'
      }
    ]
  },
  {
    id: 12,
    question: 'What\'s your preferred way of working with clients?',
    subQuestion: 'This helps us match the service delivery model to your natural strengths.',
    type: 'single',
    options: [
      { 
        text: 'Direct ongoing support (1-on-1 relationships)', 
        subtext: 'Deep, individualized work over time',
        value: 'one_on_one'
      },
      { 
        text: 'Group training & education', 
        subtext: 'Teaching many people at once',
        value: 'group_training'
      },
      { 
        text: 'Strategic consulting & advisory', 
        subtext: 'Systems-level problem solving',
        value: 'consulting'
      },
      { 
        text: 'Project-based work', 
        subtext: 'Defined scope with clear endpoints',
        value: 'project_based'
      }
    ]
  },
  {
    id: 13,
    question: 'How comfortable are you handling Protected Health Information (PHI) with HIPAA compliance?',
    subQuestion: 'This is a critical distinction between clinical and non-clinical practice paths.',
    type: 'single',
    options: [
      { 
        text: 'Very comfortable - I understand HIPAA requirements', 
        subtext: 'Ready for clinical service delivery',
        value: 'very_comfortable'
      },
      { 
        text: 'Somewhat comfortable - willing to learn', 
        subtext: 'Open to clinical tracks with training',
        value: 'somewhat_comfortable'
      },
      { 
        text: 'Not comfortable - prefer to avoid', 
        subtext: 'Better suited for non-clinical paths',
        value: 'not_comfortable'
      },
      { 
        text: 'Unsure what this means', 
        subtext: 'We\'ll help you understand the difference',
        value: 'unsure'
      }
    ]
  },
  {
    id: 14,
    question: 'How quickly do you need to generate your first revenue?',
    subQuestion: 'Different practice models have different launch timelines.',
    type: 'single',
    options: [
      { 
        text: 'ASAP - within 30-60 days', 
        subtext: 'Need to start earning quickly',
        value: 'asap'
      },
      { 
        text: 'Within 90 days', 
        subtext: 'Can invest time in proper setup',
        value: 'ninety_days'
      },
      { 
        text: 'Within 6 months', 
        subtext: 'Willing to build foundation first',
        value: 'six_months'
      },
      { 
        text: 'No rush - focused on doing it right', 
        subtext: 'Quality over speed',
        value: 'no_rush'
      }
    ]
  },
  {
    id: 15,
    question: 'Are you willing to complete insurance credentialing?',
    subQuestion: 'Insurance credentialing typically takes 3-6 months before you can bill insurance companies. This significantly impacts your timeline to first revenue for clinical services.',
    type: 'single',
    options: [
      { 
        text: 'Yes - I understand this process takes time', 
        subtext: 'Willing to wait 3-6 months to bill insurance',
        value: 'yes'
      },
      { 
        text: 'No - I need to start earning immediately', 
        subtext: 'Cannot wait for credentialing approval',
        value: 'no'
      },
      { 
        text: 'I already have active insurance panels', 
        subtext: 'Currently credentialed and can bill',
        value: 'already_credentialed'
      },
      { 
        text: 'Unsure - I need to learn more about this', 
        subtext: 'Not familiar with credentialing requirements',
        value: 'unsure'
      }
    ]
  }
]
