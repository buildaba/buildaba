const TRACK_CODES = {
  PC: "parent-coaching",
  EDU: "educator-development",
  OBM: "obm-consulting",
  TH: "clinical-therapy",
  SUP: "supervision",
  AS: "assessment-services",
};

const TRACK_NAMES = {
  PC: "Parent/Caregiver Coaching",
  EDU: "Educator Professional Development",
  OBM: "OBM/Clinic Operations Consulting",
  TH: "Clinical Therapy",
  SUP: "Clinical Supervision",
  AS: "Assessment Services",
};

export function calculateTrackScores(quizAnswers) {
  const scores = {
    PC: 0,
    EDU: 0,
    OBM: 0,
    TH: 0,
    SUP: 0,
    AS: 0,
  };

  if (!quizAnswers || Object.keys(quizAnswers).length === 0) {
    return getTopTracks(scores);
  }

  Object.values(quizAnswers).forEach((answer) => {
    if (Array.isArray(answer)) {
      answer.forEach((option) => {
        if (option.impacts) {
          Object.entries(option.impacts).forEach(([track, impact]) => {
            scores[track] = (scores[track] || 0) + impact;
          });
        }
        if (option.boosts) {
          Object.entries(option.boosts).forEach(([track, boost]) => {
            scores[track] = (scores[track] || 0) + boost;
          });
        }
      });
    } else if (answer && typeof answer === "object") {
      if (answer.scores) {
        Object.entries(answer.scores).forEach(([track, points]) => {
          scores[track] = (scores[track] || 0) + points;
        });
      }
    }
  });

  Object.keys(scores).forEach((track) => {
    if (scores[track] < 0) scores[track] = 0;
  });

  return getTopTracks(scores);
}

function getTopTracks(scores) {
  const trackArray = Object.entries(scores).map(([code, score]) => ({
    code,
    slug: TRACK_CODES[code],
    name: TRACK_NAMES[code],
    score: Math.max(0, score),
  }));

  const sortedTracks = [...trackArray].sort((a, b) => b.score - a.score);

  const maxScore = sortedTracks[0]?.score || 1;

  return {
    topTrack: sortedTracks[0],
    secondTrack: sortedTracks[1],
    thirdTrack: sortedTracks[2],
    allTracks: sortedTracks.map((track) => ({
      ...track,
      percentage: maxScore > 0 ? Math.round((track.score / maxScore) * 100) : 0,
    })),
    scores,
  };
}

export function getQuizSummary(quizAnswers) {
  if (!quizAnswers || Object.keys(quizAnswers).length === 0) {
    return {
      state: null,
      businessStage: null,
      hoursPerWeek: null,
      budget: null,
      incomeGoal: null,
      experienceLevel: null,
      constraints: [],
      challenges: [],
    };
  }

  return {
    state: quizAnswers[1]?.value || null,
    businessStage: quizAnswers[2]?.value || null,
    hoursPerWeek: quizAnswers[3]?.value || null,
    budget: quizAnswers[4]?.value || null,
    incomeGoal: quizAnswers[5]?.value || null,
    constraints: Array.isArray(quizAnswers[6])
      ? quizAnswers[6].map((a) => a.value)
      : [],
    challenges: Array.isArray(quizAnswers[7])
      ? quizAnswers[7].map((a) => a.value)
      : [],
    experienceLevel: quizAnswers[8]?.value || null,
  };
}

export function getBusinessStageLabel(value) {
  const labels = {
    exploring: "Exploring ideas",
    idea: "Have an idea",
    planning: "Planning phase",
    launching: "Ready to launch",
    growing: "Growing business",
  };
  return labels[value] || value;
}

export function getHoursPerWeekLabel(value) {
  const labels = {
    "<5": "Less than 5 hours/week",
    "5-10": "5-10 hours/week",
    "10-20": "10-20 hours/week",
    "20-30": "20-30 hours/week",
    "30+": "30+ hours/week",
  };
  return labels[value] || value;
}

export function getBudgetLabel(value) {
  const labels = {
    minimal: "$0-$500 (minimal)",
    low: "$500-$2,000 (low)",
    moderate: "$2,000-$5,000 (moderate)",
    significant: "$5,000-$15,000 (significant)",
    high: "$15,000+ (high)",
  };
  return labels[value] || value;
}

export function getIncomeGoalLabel(value) {
  const labels = {
    extra: "$1,000-$3,000/month",
    supplement: "$3,000-$6,000/month",
    replace: "$6,000-$10,000/month",
    growth: "$10,000-$20,000/month",
    substantial: "$20,000+/month",
  };
  return labels[value] || value;
}

export function getExperienceLevelLabel(value) {
  const labels = {
    new: "New BCBA (0-2 years)",
    experienced: "Experienced BCBA (3-5 years)",
    senior: "Senior BCBA (6-10 years)",
    veteran: "Veteran BCBA (10+ years)",
  };
  return labels[value] || value;
}

export function convertHoursToNumber(hoursValue) {
  if (!hoursValue) return 15;

  if (typeof hoursValue === "number") return hoursValue;

  const hoursMap = {
    "<5": 3,
    "5-10": 7.5,
    "10-20": 15,
    "20-30": 25,
    "30+": 35,
  };

  return hoursMap[hoursValue] || 15;
}

export function mapProfileToQuizAnswers(profileResponses) {
  const quizAnswers = {};

  if (profileResponses.state) {
    quizAnswers[1] = {
      value: profileResponses.state,
      scores: {},
    };
  }

  if (profileResponses.businessStage) {
    quizAnswers[2] = {
      value: profileResponses.businessStage,
      scores: getBusinessStageScores(profileResponses.businessStage),
    };
  }

  if (profileResponses.hoursPerWeek) {
    quizAnswers[3] = {
      value: profileResponses.hoursPerWeek,
      scores: getHoursScores(profileResponses.hoursPerWeek),
    };
  }

  if (profileResponses.budget) {
    quizAnswers[4] = {
      value: profileResponses.budget,
      scores: getBudgetScores(profileResponses.budget),
    };
  }

  if (profileResponses.incomeGoal) {
    quizAnswers[5] = {
      value: profileResponses.incomeGoal,
      scores: getIncomeGoalScores(profileResponses.incomeGoal),
    };
  }

  if (profileResponses.constraints && profileResponses.constraints.length > 0) {
    quizAnswers[6] = profileResponses.constraints.map((c) => ({
      value: c,
      impacts: getConstraintImpacts(c),
    }));
  }

  if (profileResponses.challenges && profileResponses.challenges.length > 0) {
    quizAnswers[7] = profileResponses.challenges.map((c) => ({
      value: c,
      impacts: getChallengeImpacts(c),
    }));
  }

  if (profileResponses.experienceLevel) {
    quizAnswers[8] = {
      value: profileResponses.experienceLevel,
      scores: getExperienceScores(profileResponses.experienceLevel),
    };
  }

  return quizAnswers;
}

export function getStateLabel(value) {
  const stateNames = {
    AL: "Alabama",
    AK: "Alaska",
    AZ: "Arizona",
    AR: "Arkansas",
    CA: "California",
    CO: "Colorado",
    CT: "Connecticut",
    DE: "Delaware",
    FL: "Florida",
    GA: "Georgia",
    HI: "Hawaii",
    ID: "Idaho",
    IL: "Illinois",
    IN: "Indiana",
    IA: "Iowa",
    KS: "Kansas",
    KY: "Kentucky",
    LA: "Louisiana",
    ME: "Maine",
    MD: "Maryland",
    MA: "Massachusetts",
    MI: "Michigan",
    MN: "Minnesota",
    MS: "Mississippi",
    MO: "Missouri",
    MT: "Montana",
    NE: "Nebraska",
    NV: "Nevada",
    NH: "New Hampshire",
    NJ: "New Jersey",
    NM: "New Mexico",
    NY: "New York",
    NC: "North Carolina",
    ND: "North Dakota",
    OH: "Ohio",
    OK: "Oklahoma",
    OR: "Oregon",
    PA: "Pennsylvania",
    RI: "Rhode Island",
    SC: "South Carolina",
    SD: "South Dakota",
    TN: "Tennessee",
    TX: "Texas",
    UT: "Utah",
    VT: "Vermont",
    VA: "Virginia",
    WA: "Washington",
    WV: "West Virginia",
    WI: "Wisconsin",
    WY: "Wyoming",
  };
  return stateNames[value] || value;
}

function getBusinessStageScores(stage) {
  const scoreMap = {
    exploring: { PC: 3, EDU: 3, OBM: 2, TH: 1, SUP: 1, AS: 1 },
    idea: { PC: 3, EDU: 3, OBM: 3, TH: 2, SUP: 2, AS: 2 },
    planning: { PC: 4, EDU: 4, OBM: 4, TH: 3, SUP: 3, AS: 3 },
    launching: { PC: 5, EDU: 5, OBM: 5, TH: 4, SUP: 4, AS: 4 },
    growing: { PC: 4, EDU: 4, OBM: 5, TH: 5, SUP: 5, AS: 5 },
  };
  return scoreMap[stage] || { PC: 3, EDU: 3, OBM: 3, TH: 3, SUP: 3, AS: 3 };
}

function getHoursScores(hours) {
  const scoreMap = {
    "<5": { PC: 5, EDU: 5, OBM: 2, TH: 1, SUP: 3, AS: 4 },
    "5-10": { PC: 5, EDU: 5, OBM: 4, TH: 2, SUP: 4, AS: 5 },
    "10-20": { PC: 4, EDU: 4, OBM: 5, TH: 4, SUP: 5, AS: 5 },
    "20-30": { PC: 3, EDU: 3, OBM: 4, TH: 5, SUP: 5, AS: 4 },
    "30+": { PC: 2, EDU: 2, OBM: 3, TH: 5, SUP: 5, AS: 3 },
  };
  return scoreMap[hours] || { PC: 3, EDU: 3, OBM: 3, TH: 3, SUP: 3, AS: 3 };
}

function getBudgetScores(budget) {
  const scoreMap = {
    minimal: { PC: 5, EDU: 5, OBM: 3, TH: 1, SUP: 3, AS: 2 },
    low: { PC: 5, EDU: 5, OBM: 4, TH: 2, SUP: 4, AS: 3 },
    moderate: { PC: 4, EDU: 4, OBM: 5, TH: 3, SUP: 5, AS: 4 },
    significant: { PC: 3, EDU: 3, OBM: 5, TH: 5, SUP: 5, AS: 5 },
    high: { PC: 2, EDU: 2, OBM: 4, TH: 5, SUP: 4, AS: 5 },
  };
  return scoreMap[budget] || { PC: 3, EDU: 3, OBM: 3, TH: 3, SUP: 3, AS: 3 };
}

function getIncomeGoalScores(goal) {
  const scoreMap = {
    extra: { PC: 5, EDU: 5, OBM: 3, TH: 2, SUP: 3, AS: 3 },
    supplement: { PC: 4, EDU: 4, OBM: 4, TH: 3, SUP: 4, AS: 4 },
    replace: { PC: 3, EDU: 3, OBM: 5, TH: 4, SUP: 5, AS: 5 },
    growth: { PC: 2, EDU: 2, OBM: 5, TH: 5, SUP: 5, AS: 5 },
    substantial: { PC: 1, EDU: 1, OBM: 4, TH: 5, SUP: 4, AS: 5 },
  };
  return scoreMap[goal] || { PC: 3, EDU: 3, OBM: 3, TH: 3, SUP: 3, AS: 3 };
}

function getConstraintImpacts(constraint) {
  const impactMap = {
    insurance: { TH: -5, SUP: -3, AS: -5 },
    compliance: { TH: -4, SUP: -3, AS: -4, PC: 2, EDU: 2, OBM: 1 },
    employees: { TH: -3, OBM: -2, PC: 2, EDU: 1 },
    direct_clients: { TH: -4, SUP: -2, AS: -3, PC: 3, EDU: 4, OBM: 5 },
    marketing: { PC: -2, EDU: -2, OBM: -1, TH: 1, SUP: 2, AS: 1 },
    investment: { TH: -5, AS: -4, OBM: -3, PC: 3, EDU: 3, SUP: 2 },
    education: { SUP: -2, TH: -1, AS: -2, PC: 1, EDU: 1, OBM: 2 },
  };
  return impactMap[constraint] || {};
}

function getChallengeImpacts(challenge) {
  const impactMap = {
    business_model: { PC: 2, EDU: 2, OBM: 1 },
    limited_time: { PC: 3, EDU: 3, OBM: 2, TH: -2, SUP: -1 },
    no_experience: { PC: 2, EDU: 2, TH: -2, OBM: -1 },
    market_demand: { PC: 1, EDU: 1, OBM: 1 },
    fear_stability: { PC: 2, EDU: 2, TH: -1 },
    find_clients: { PC: 1, EDU: 1, OBM: 2 },
    financial: { PC: 3, EDU: 3, OBM: 2, TH: -2 },
  };
  return impactMap[challenge] || {};
}

function getExperienceScores(level) {
  const scoreMap = {
    new: { PC: 3, EDU: 4, OBM: 2, TH: 3, SUP: 2, AS: 3 },
    experienced: { PC: 4, EDU: 4, OBM: 4, TH: 4, SUP: 4, AS: 4 },
    senior: { PC: 4, EDU: 5, OBM: 5, TH: 5, SUP: 5, AS: 5 },
    veteran: { PC: 5, EDU: 5, OBM: 5, TH: 5, SUP: 5, AS: 5 },
  };
  return scoreMap[level] || { PC: 3, EDU: 3, OBM: 3, TH: 3, SUP: 3, AS: 3 };
}

export function generateTrackJustifications(allTracks, profileSummary) {
  if (!allTracks || !profileSummary) return {};

  const justifications = {};

  allTracks.forEach((track) => {
    const reasons = [];

    if (track.code === "PC") {
      if (
        profileSummary.hoursPerWeek &&
        ["<5", "5-10"].includes(profileSummary.hoursPerWeek)
      ) {
        reasons.push("Perfect for your limited time availability");
      }
      if (
        profileSummary.budget &&
        ["minimal", "low"].includes(profileSummary.budget)
      ) {
        reasons.push("Very low startup costs");
      }
      if (
        profileSummary.constraints &&
        profileSummary.constraints.includes("direct_clients")
      ) {
        reasons.push("No direct clinical client work required");
      }
      if (
        profileSummary.constraints &&
        profileSummary.constraints.includes("insurance")
      ) {
        reasons.push("No insurance billing needed");
      }
    }

    if (track.code === "EDU") {
      if (
        profileSummary.hoursPerWeek &&
        ["<5", "5-10"].includes(profileSummary.hoursPerWeek)
      ) {
        reasons.push("Flexible time commitment");
      }
      if (
        profileSummary.budget &&
        ["minimal", "low"].includes(profileSummary.budget)
      ) {
        reasons.push("Minimal upfront investment");
      }
      if (
        profileSummary.experienceLevel &&
        ["senior", "veteran"].includes(profileSummary.experienceLevel)
      ) {
        reasons.push("Great leverage for your expertise");
      }
    }

    if (track.code === "OBM") {
      if (
        profileSummary.hoursPerWeek &&
        ["10-20", "20-30"].includes(profileSummary.hoursPerWeek)
      ) {
        reasons.push("Good fit for your time commitment");
      }
      if (
        profileSummary.budget &&
        ["moderate", "significant"].includes(profileSummary.budget)
      ) {
        reasons.push("Matches your investment level");
      }
      if (
        profileSummary.experienceLevel &&
        ["senior", "veteran"].includes(profileSummary.experienceLevel)
      ) {
        reasons.push("Leverages your operational expertise");
      }
      if (
        profileSummary.constraints &&
        profileSummary.constraints.includes("direct_clients")
      ) {
        reasons.push("Consulting-focused, not direct client work");
      }
    }

    if (track.code === "TH") {
      if (
        profileSummary.hoursPerWeek &&
        ["20-30", "30+"].includes(profileSummary.hoursPerWeek)
      ) {
        reasons.push("Aligned with your full-time commitment");
      }
      if (
        profileSummary.budget &&
        ["significant", "high"].includes(profileSummary.budget)
      ) {
        reasons.push("Supported by your investment budget");
      }
      if (
        profileSummary.incomeGoal &&
        ["growth", "substantial"].includes(profileSummary.incomeGoal)
      ) {
        reasons.push("Strong income potential matches your goals");
      }
    }

    if (track.code === "SUP") {
      if (
        profileSummary.hoursPerWeek &&
        ["10-20", "20-30", "30+"].includes(profileSummary.hoursPerWeek)
      ) {
        reasons.push("Good match for your availability");
      }
      if (
        profileSummary.experienceLevel &&
        ["senior", "veteran"].includes(profileSummary.experienceLevel)
      ) {
        reasons.push("Your experience is ideal for supervision");
      }
      if (
        profileSummary.budget &&
        ["moderate", "significant"].includes(profileSummary.budget)
      ) {
        reasons.push("Fits your investment capacity");
      }
    }

    if (track.code === "AS") {
      if (
        profileSummary.hoursPerWeek &&
        ["5-10", "10-20"].includes(profileSummary.hoursPerWeek)
      ) {
        reasons.push("Flexible scheduling fits your availability");
      }
      if (
        profileSummary.budget &&
        ["moderate", "significant", "high"].includes(profileSummary.budget)
      ) {
        reasons.push("Investment aligns with setup needs");
      }
      if (
        profileSummary.experienceLevel &&
        ["experienced", "senior", "veteran"].includes(
          profileSummary.experienceLevel,
        )
      ) {
        reasons.push("Your expertise supports this specialized service");
      }
    }

    if (reasons.length === 0) {
      reasons.push("Matches your overall profile and goals");
    }

    justifications[track.code] = reasons.join(" • ");
  });

  return justifications;
}
