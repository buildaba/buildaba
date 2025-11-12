// Transforms quiz answers into profile data structure for database persistence

export function mapQuizToProfile(quizAnswers) {
  if (!quizAnswers || quizAnswers.length === 0) {
    return null
  }

  // Extract preferences from quiz answers
  const preferences = {}
  const constraints = []
  
  // Question 1: Primary motivation
  if (quizAnswers[0]) {
    const motivationMap = {
      'More clinical autonomy': { preference: 'autonomy', value: 'high' },
      'Higher income potential': { preference: 'revenue_goal', value: 'high' },
      'Work-life balance': { preference: 'time_flexibility', value: 'high' },
      'Making broader impact': { preference: 'impact_focus', value: 'high' }
    }
    const motivation = motivationMap[quizAnswers[0].text]
    if (motivation) {
      preferences[motivation.preference] = motivation.value
    }
  }

  // Question 2: Compliance tolerance
  if (quizAnswers[1]) {
    const complianceMap = {
      'I prefer to avoid them': { constraint: 'avoid_clinical_compliance' },
      'Necessary but manageable': { preference: 'compliance_comfort', value: 'moderate' },
      'I embrace the structure': { preference: 'compliance_comfort', value: 'high' },
      'Neutral - depends on the work': { preference: 'compliance_comfort', value: 'neutral' }
    }
    const compliance = complianceMap[quizAnswers[1].text]
    if (compliance) {
      if (compliance.constraint) {
        constraints.push(compliance.constraint)
      } else {
        preferences[compliance.preference] = compliance.value
      }
    }
  }

  // Question 3: Risk tolerance / Investment
  if (quizAnswers[2]) {
    const riskMap = {
      'Very low - minimal startup costs': { preference: 'startup_budget', value: 'low' },
      'Low to moderate': { preference: 'startup_budget', value: 'moderate' },
      'Moderate - willing to invest': { preference: 'startup_budget', value: 'high' },
      'High - ready for major investment': { preference: 'startup_budget', value: 'very_high' }
    }
    const risk = riskMap[quizAnswers[2].text]
    if (risk) {
      preferences[risk.preference] = risk.value
    }
  }

  return {
    preferences,
    constraints
  }
}

export function calculateQuizResults(quizAnswers) {
  const scores = { PC: 0, EDU: 0, OBM: 0, TH: 0, SUP: 0, AS: 0 }
  
  quizAnswers.forEach(answer => {
    Object.entries(answer.value).forEach(([track, points]) => {
      scores[track] = (scores[track] || 0) + points
    })
  })

  const trackNames = {
    PC: 'Parent/Caregiver Coaching',
    EDU: 'Educator Professional Development',
    OBM: 'OBM/Clinic Operations Consulting',
    TH: 'Clinical Therapy',
    SUP: 'Clinical Supervision',
    AS: 'Assessment Services',
  }

  const sortedTracks = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([code, score]) => ({ 
      code, 
      name: trackNames[code], 
      score,
      percentage: Math.round((score / 9) * 100)
    }))

  return sortedTracks
}
