// Simple Practice Model Scoring
// Works with the actual quiz data we save to the database

const TRACKS = {
  PC: "Parent/Caregiver Coaching",
  EDU: "Educator PD & Consultation",
  OBM: "OBM Consulting",
  TH: "Clinical Therapy",
  SUP: "Clinical Supervision",
  AS: "Assessment Services",
};

// Normalize quiz answers from database to flat object
export function normalizeQuizAnswers(answersArray) {
  if (!Array.isArray(answersArray) || answersArray.length === 0) {
    return null;
  }

  const getValue = (index) => {
    const answer = answersArray[index];
    if (!answer) return null;
    return answer.value || answer.text || answer;
  };

  return {
    // Qualifier questions (0-2)
    bcbaCertified: getValue(0),
    hasClients: getValue(1),
    businessStage: getValue(2),

    // Core questions (3-10)
    practiceGoal: getValue(3),
    state: getValue(4),
    hoursPerWeek: getValue(5),
    budget: getValue(6),
    incomeGoal: getValue(7),
    constraints: getValue(8),
    challenges: getValue(9),
    experienceLevel: getValue(10),

    // Strategic questions (11-15)
    buyerPreference: getValue(11),
    deliveryStyle: getValue(12),
    hipaaComfort: getValue(13),
    speedToRevenue: getValue(14),
    credentialingWilling: getValue(15),
  };
}

// Calculate practice model recommendations with simple lookup tables
export function calculatePracticeModelRecommendations(answersArray) {
  const answers = normalizeQuizAnswers(answersArray);

  if (!answers) {
    return {
      recommendations: [],
      scores: {},
      warnings: [],
    };
  }

  // Initialize scores for all tracks
  const scores = {
    PC: 0,
    EDU: 0,
    OBM: 0,
    TH: 0,
    SUP: 0,
    AS: 0,
  };

  const warnings = [];
  const justifications = {
    PC: [],
    EDU: [],
    OBM: [],
    TH: [],
    SUP: [],
    AS: [],
  };

  // Buyer Preference scoring
  if (answers.buyerPreference) {
    switch (answers.buyerPreference) {
      case "parents":
        scores.PC += 30;
        scores.TH += 20;
        justifications.PC.push("Works directly with parents");
        justifications.TH.push("Serves families seeking therapy");
        break;
      case "educators":
        scores.EDU += 30;
        scores.PC += 10;
        justifications.EDU.push("Matches educator buyer preference");
        break;
      case "practice_owners":
        scores.OBM += 30;
        scores.SUP += 15;
        justifications.OBM.push("Serves practice owners directly");
        justifications.SUP.push("Practice owners need supervisors");
        break;
      case "trainees":
        scores.SUP += 30;
        scores.EDU += 10;
        justifications.SUP.push("Works with trainees seeking supervision");
        break;
      case "multiple":
        scores.AS += 25;
        scores.PC += 10;
        scores.EDU += 10;
        justifications.AS.push("Serves diverse client types");
        break;
    }
  }

  // Delivery Style scoring
  if (answers.deliveryStyle) {
    switch (answers.deliveryStyle) {
      case "one_on_one":
        scores.TH += 25;
        scores.SUP += 20;
        scores.AS += 15;
        justifications.TH.push("1:1 therapy delivery");
        justifications.SUP.push("Individual supervision sessions");
        break;
      case "group_training":
        scores.PC += 25;
        scores.EDU += 25;
        justifications.PC.push("Parent group workshops");
        justifications.EDU.push("Group training format");
        break;
      case "consulting":
        scores.OBM += 25;
        scores.EDU += 15;
        justifications.OBM.push("Consulting delivery model");
        break;
      case "project_based":
        scores.AS += 25;
        scores.OBM += 15;
        justifications.AS.push("Project-based assessments");
        break;
    }
  }

  // Hours per week scoring
  if (answers.hoursPerWeek) {
    switch (answers.hoursPerWeek) {
      case "part_time":
        scores.PC += 20;
        scores.SUP += 15;
        scores.EDU += 15;
        justifications.PC.push("Flexible part-time model");
        justifications.SUP.push("Can be part-time");
        break;
      case "full_time":
        scores.TH += 15;
        scores.OBM += 15;
        scores.AS += 15;
        break;
      case "full_time_plus":
        scores.TH += 20;
        scores.OBM += 20;
        break;
    }
  }

  // Budget scoring
  if (answers.budget) {
    switch (answers.budget) {
      case "minimal":
        scores.PC += 25;
        scores.SUP += 20;
        scores.EDU += 20;
        justifications.PC.push("Low startup costs");
        justifications.SUP.push("Minimal overhead");
        justifications.EDU.push("Low initial investment");
        break;
      case "moderate":
        scores.OBM += 15;
        scores.AS += 15;
        break;
      case "significant":
        scores.TH += 20;
        scores.AS += 20;
        break;
    }
  }

  // HIPAA comfort scoring (critical filter)
  if (answers.hipaaComfort === "not_comfortable") {
    // Heavily penalize clinical tracks
    scores.TH -= 40;
    scores.SUP -= 40;
    scores.AS -= 40;
    // Boost non-clinical
    scores.PC += 20;
    scores.EDU += 20;
    scores.OBM += 15;
    justifications.PC.push("Minimal HIPAA requirements");
    justifications.EDU.push("No PHI handling");
    justifications.OBM.push("Limited compliance overhead");
    warnings.push({
      type: "hipaa_discomfort",
      severity: "high",
      message:
        "Clinical tracks (Therapy, Supervision, Assessments) require extensive HIPAA compliance. We prioritized non-clinical options.",
    });
  }

  // Speed to revenue scoring
  if (answers.speedToRevenue) {
    switch (answers.speedToRevenue) {
      case "immediate":
        scores.PC += 20;
        scores.SUP += 20;
        justifications.PC.push("Quick to launch");
        justifications.SUP.push("Fast revenue generation");
        break;
      case "3_months":
        scores.EDU += 15;
        scores.OBM += 15;
        break;
      case "6_months":
        scores.TH += 10;
        scores.AS += 10;
        break;
    }
  }

  // Credentialing willingness scoring
  if (answers.credentialingWilling === "yes") {
    scores.TH += 20;
    scores.AS += 15;
    justifications.TH.push("Willing to credential with insurance");
    justifications.AS.push("Insurance credentialing accepted");
  } else if (answers.credentialingWilling === "no") {
    scores.PC += 15;
    scores.EDU += 15;
    scores.OBM += 15;
    scores.SUP += 15;
    justifications.PC.push("Cash-pay model");
  }

  // Experience level scoring
  if (answers.experienceLevel) {
    switch (answers.experienceLevel) {
      case "newly_certified":
        scores.PC += 15;
        scores.SUP += 15;
        justifications.PC.push("Great for newer BCBAs");
        break;
      case "experienced":
        scores.OBM += 15;
        scores.AS += 15;
        break;
      case "expert":
        scores.EDU += 15;
        scores.OBM += 15;
        scores.AS += 15;
        break;
    }
  }

  // Sort tracks by score
  const sorted = Object.entries(scores)
    .map(([code, score]) => ({
      code,
      name: TRACKS[code],
      slug: code.toLowerCase().replace("_", "-"),
      score,
      justification:
        justifications[code].length > 0
          ? justifications[code].slice(0, 3).join(". ") + "."
          : "Matches your overall profile and goals",
      percentage: 0, // Will calculate below
    }))
    .sort((a, b) => b.score - a.score);

  // Calculate percentages relative to top score
  const maxScore = sorted[0]?.score || 1;
  sorted.forEach((track) => {
    track.percentage =
      maxScore > 0 ? Math.round((track.score / maxScore) * 100) : 0;
  });

  return {
    recommendations: sorted.slice(0, 3),
    allTracks: sorted,
    scores,
    warnings,
    topTrack: sorted[0]?.name || null,
    secondTrack: sorted[1]?.name || null,
    thirdTrack: sorted[2]?.name || null,
  };
}
