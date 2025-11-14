export const quizQuestions = [
  {
    id: 1,
    question: 'What state will you primarily practice in?',
    type: 'state_selector',
  },
  {
    id: 2,
    question: 'What stage is your business idea currently in?',
    type: 'single',
    options: [
      { 
        text: 'No clear idea yet - need to find the right model', 
        subtext: "You're in the early ideation phase",
        value: 'exploring', 
        scores: { PC: 1, EDU: 1, OBM: 1, TH: 1, SUP: 1, AS: 1 } 
      },
      { 
        text: 'Have an idea but haven\'t started', 
        subtext: 'Evaluating your concept and market fit',
        value: 'idea', 
        scores: { PC: 2, EDU: 2, OBM: 1 } 
      },
      { 
        text: 'Just starting to plan and research', 
        subtext: 'Researching market opportunities',
        value: 'planning', 
        scores: { TH: 2, SUP: 2, AS: 2 } 
      },
      { 
        text: 'Ready to launch soon', 
        subtext: 'Working on your MVP or first offering',
        value: 'launching', 
        scores: { PC: 3, EDU: 3, OBM: 2 } 
      },
      { 
        text: 'Already running, looking to grow', 
        subtext: 'Actively serving clients and seeking scale',
        value: 'growing', 
        scores: { OBM: 3, TH: 3, SUP: 3 } 
      }
    ]
  },
  {
    id: 3,
    question: 'How many hours per week can you realistically commit to your BCBA business?',
    type: 'single',
    options: [
      { 
        text: 'Less than 5 hours/week', 
        subtext: 'Perfect for passive income strategies',
        value: '<5', 
        scores: { PC: 3, EDU: 3 } 
      },
      { 
        text: '5-10 hours/week', 
        subtext: 'Ideal for side hustle development',
        value: '5-10', 
        scores: { PC: 2, EDU: 2, SUP: 1 } 
      },
      { 
        text: '10-20 hours/week', 
        subtext: 'Great for serious business building',
        value: '10-20', 
        scores: { SUP: 2, AS: 2, TH: 1 } 
      },
      { 
        text: '20-30 hours/week', 
        subtext: 'Nearly full-time dedication',
        value: '20-30', 
        scores: { TH: 3, AS: 3, OBM: 2 } 
      },
      { 
        text: '30+ hours/week', 
        subtext: 'Full-time entrepreneurial focus',
        value: '30+', 
        scores: { TH: 3, AS: 3, OBM: 3 } 
      }
    ]
  },
  {
    id: 4,
    question: 'What is your starting budget for launching your BCBA business?',
    type: 'single',
    options: [
      { 
        text: 'Minimal ($0-$500)', 
        subtext: 'Bootstrap with what you have',
        value: 'minimal', 
        scores: { PC: 3, EDU: 3, SUP: 2 } 
      },
      { 
        text: 'Low ($500-$2,000)', 
        subtext: 'Willing to invest a bit',
        value: 'low', 
        scores: { PC: 2, EDU: 2, OBM: 1 } 
      },
      { 
        text: 'Moderate ($2,000-$5,000)', 
        subtext: 'Serious initial investment',
        value: 'moderate', 
        scores: { TH: 2, AS: 2, OBM: 2 } 
      },
      { 
        text: 'Significant ($5,000-$15,000)', 
        subtext: 'Ready to invest properly',
        value: 'significant', 
        scores: { TH: 3, AS: 3, OBM: 3 } 
      },
      { 
        text: 'High ($15,000+)', 
        subtext: 'All-in commitment',
        value: 'high', 
        scores: { TH: 3, AS: 3, OBM: 3 } 
      }
    ]
  },
  {
    id: 5,
    question: 'What is your primary income goal?',
    type: 'single',
    options: [
      { 
        text: '$1,000-$3,000/month extra income', 
        subtext: 'Supplement your current income',
        value: 'extra', 
        scores: { PC: 3, EDU: 3 } 
      },
      { 
        text: '$3,000-$6,000/month', 
        subtext: 'Meaningful supplemental revenue',
        value: 'supplement', 
        scores: { PC: 2, EDU: 2, SUP: 2 } 
      },
      { 
        text: '$6,000-$10,000/month', 
        subtext: 'Replace your current salary',
        value: 'replace', 
        scores: { TH: 2, SUP: 3, AS: 2 } 
      },
      { 
        text: '$10,000-$20,000/month', 
        subtext: 'Achieve significant growth',
        value: 'growth', 
        scores: { TH: 3, AS: 3, OBM: 2 } 
      },
      { 
        text: '$20,000+/month', 
        subtext: 'Build substantial wealth',
        value: 'substantial', 
        scores: { OBM: 3, TH: 3, AS: 3 } 
      }
    ]
  },
  {
    id: 6,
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
    id: 7,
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
    id: 8,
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
  }
]
