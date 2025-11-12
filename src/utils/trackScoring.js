const TRACK_CODES = {
  PC: 'parent-coaching',
  EDU: 'educator-development',
  OBM: 'obm-consulting',
  TH: 'clinical-therapy',
  SUP: 'supervision',
  AS: 'assessment-services'
}

const TRACK_NAMES = {
  PC: 'Parent/Caregiver Coaching',
  EDU: 'Educator Professional Development',
  OBM: 'OBM/Clinic Operations Consulting',
  TH: 'Clinical Therapy',
  SUP: 'Clinical Supervision',
  AS: 'Assessment Services'
}

export function calculateTrackScores(quizAnswers) {
  const scores = {
    PC: 0,
    EDU: 0,
    OBM: 0,
    TH: 0,
    SUP: 0,
    AS: 0
  }

  if (!quizAnswers || Object.keys(quizAnswers).length === 0) {
    return getTopTracks(scores)
  }

  Object.values(quizAnswers).forEach(answer => {
    if (Array.isArray(answer)) {
      answer.forEach(option => {
        if (option.impacts) {
          Object.entries(option.impacts).forEach(([track, impact]) => {
            scores[track] = (scores[track] || 0) + impact
          })
        }
        if (option.boosts) {
          Object.entries(option.boosts).forEach(([track, boost]) => {
            scores[track] = (scores[track] || 0) + boost
          })
        }
      })
    } else if (answer && typeof answer === 'object') {
      if (answer.scores) {
        Object.entries(answer.scores).forEach(([track, points]) => {
          scores[track] = (scores[track] || 0) + points
        })
      }
    }
  })

  Object.keys(scores).forEach(track => {
    if (scores[track] < 0) scores[track] = 0
  })

  return getTopTracks(scores)
}

function getTopTracks(scores) {
  const trackArray = Object.entries(scores).map(([code, score]) => ({
    code,
    slug: TRACK_CODES[code],
    name: TRACK_NAMES[code],
    score: Math.max(0, score)
  }))

  const sortedTracks = [...trackArray].sort((a, b) => b.score - a.score)

  const maxScore = sortedTracks[0]?.score || 1
  
  return {
    topTrack: sortedTracks[0],
    secondTrack: sortedTracks[1],
    thirdTrack: sortedTracks[2],
    allTracks: sortedTracks.map(track => ({
      ...track,
      percentage: maxScore > 0 ? Math.round((track.score / maxScore) * 100) : 0
    })),
    scores
  }
}

export function getQuizSummary(quizAnswers) {
  if (!quizAnswers || Object.keys(quizAnswers).length === 0) {
    return {
      businessStage: null,
      hoursPerWeek: null,
      budget: null,
      incomeGoal: null,
      experienceLevel: null,
      constraints: [],
      challenges: []
    }
  }

  return {
    businessStage: quizAnswers[1]?.value || null,
    hoursPerWeek: quizAnswers[2]?.value || null,
    budget: quizAnswers[3]?.value || null,
    incomeGoal: quizAnswers[4]?.value || null,
    constraints: Array.isArray(quizAnswers[5]) ? quizAnswers[5].map(a => a.value) : [],
    challenges: Array.isArray(quizAnswers[6]) ? quizAnswers[6].map(a => a.value) : [],
    experienceLevel: quizAnswers[7]?.value || null
  }
}

export function getBusinessStageLabel(value) {
  const labels = {
    'exploring': 'Exploring ideas',
    'idea': 'Have an idea',
    'planning': 'Planning phase',
    'launching': 'Ready to launch',
    'growing': 'Growing business'
  }
  return labels[value] || value
}

export function getHoursPerWeekLabel(value) {
  const labels = {
    '<5': 'Less than 5 hours/week',
    '5-10': '5-10 hours/week',
    '10-20': '10-20 hours/week',
    '20-30': '20-30 hours/week',
    '30+': '30+ hours/week'
  }
  return labels[value] || value
}

export function getBudgetLabel(value) {
  const labels = {
    'minimal': '$0-$500 (minimal)',
    'low': '$500-$2,000 (low)',
    'moderate': '$2,000-$5,000 (moderate)',
    'significant': '$5,000-$15,000 (significant)',
    'high': '$15,000+ (high)'
  }
  return labels[value] || value
}

export function getIncomeGoalLabel(value) {
  const labels = {
    'extra': '$1,000-$3,000/month',
    'supplement': '$3,000-$6,000/month',
    'replace': '$6,000-$10,000/month',
    'growth': '$10,000-$20,000/month',
    'substantial': '$20,000+/month'
  }
  return labels[value] || value
}

export function getExperienceLevelLabel(value) {
  const labels = {
    'new': 'New BCBA (0-2 years)',
    'experienced': 'Experienced BCBA (3-5 years)',
    'senior': 'Senior BCBA (6-10 years)',
    'veteran': 'Veteran BCBA (10+ years)'
  }
  return labels[value] || value
}

export function convertHoursToNumber(hoursValue) {
  if (!hoursValue) return 15
  
  if (typeof hoursValue === 'number') return hoursValue
  
  const hoursMap = {
    '<5': 3,
    '5-10': 7.5,
    '10-20': 15,
    '20-30': 25,
    '30+': 35
  }
  
  return hoursMap[hoursValue] || 15
}
