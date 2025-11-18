// BCBA Practice Archetypes based on quiz responses

export const ARCHETYPES = {
  CLINICAL_BUILDER: {
    id: "clinical_builder",
    name: "The Clinical Builder",
    tagline: "The Hands-On Practitioner",
    description:
      "You thrive on direct clinical work and building sustainable, client-focused practices with strong foundations.",
    icon: "🏗️",
    advantages: [
      "Your time constraints force you to focus only on what actually moves the needle. No time for perfectionism or overthinking - just pure execution on validated ideas.",
      "Customer acquisition will be your biggest challenge. With limited time and budget, you cannot rely on paid ads or complex funnels. You will need to build audience and validate simultaneously through organic content and network leverage.",
    ],
    limitations: [
      "Limited time and budget mean you will need to prioritize ruthlessly",
      "Growth will be methodical rather than explosive",
    ],
    frameworkPreview:
      "Start with audience-first validation by documenting your business journey publicly.",
    nextMove:
      "Pick your niche today and start documenting your journey on social media this week. Do not wait for perfect clarity - start with curious exploration and let the market guide you.",
  },

  PRACTICE_SCALER: {
    id: "practice_scaler",
    name: "The Practice Scaler",
    tagline: "The Systems & Growth Expert",
    description:
      "You are focused on building scalable systems, processes, and teams to create sustainable growth and impact.",
    icon: "📈",
    advantages: [
      "You have the resources and experience to build systems that scale beyond just your time",
      "Your focus on processes and documentation creates defensible competitive advantages",
      "You can leverage both your expertise and your network for accelerated growth",
    ],
    limitations: [
      "Complexity can become a barrier if not managed carefully",
      "Hiring and team management adds operational overhead",
    ],
    frameworkPreview:
      "Build robust systems and leverage your network for sustainable scaling.",
    nextMove:
      "Choose one specific group of people facing a problem you are curious about solving. Focus on problems you can research and understand quickly, then build a simple lead magnet to validate demand through your existing network and social media.",
  },

  SOLO_SPECIALIST: {
    id: "solo_specialist",
    name: "The Solo Specialist",
    tagline: "The Expert Consultant",
    description:
      "You excel at high-value consulting, coaching, and knowledge work that leverages your deep expertise without scaling complexity.",
    icon: "⭐",
    advantages: [
      "Low overhead and complexity means faster iteration and validation",
      "High-value services command premium pricing without large teams",
      "Flexibility to pivot quickly based on market feedback",
    ],
    limitations: [
      "Revenue is directly tied to your available time",
      "May need to develop new skills outside clinical expertise (marketing, sales)",
    ],
    frameworkPreview:
      "Leverage your expertise for high-impact, low-complexity service delivery.",
    nextMove:
      "Outline your lead magnet concept and validate the idea by asking 3 people in your network if they would want it. Do not wait for perfect clarity on your niche - you can always pivot based on actual feedback, but you cannot pivot based on analysis alone.",
  },
};

export function assignArchetype(quizAnswers) {
  // Validate input
  if (!quizAnswers || typeof quizAnswers !== "object") {
    console.error(
      "Invalid quizAnswers provided to assignArchetype:",
      quizAnswers,
    );
    throw new Error("Invalid quiz answers: expected an object");
  }

  // Initialize archetype scores
  const scores = {
    clinical_builder: 0,
    practice_scaler: 0,
    solo_specialist: 0,
  };

  // Q3: BCBA Journey / Practice Intent (replaces old "business stage")
  const journey = quizAnswers[3]?.value || quizAnswers["3"]?.value;
  if (journey === "exploring_practice" || journey === "figuring_out") {
    scores.clinical_builder += 2;
    scores.solo_specialist += 1;
  } else if (journey === "scaling_practice") {
    scores.practice_scaler += 3;
  }

  // Q5: Time Commitment (hours per week)
  const time = quizAnswers[5]?.value || quizAnswers["5"]?.value;
  if (time === "<5" || time === "5-10") {
    scores.solo_specialist += 3;
    scores.clinical_builder += 2;
  } else if (time === "30+") {
    scores.practice_scaler += 3;
  }

  // Q6: Budget
  const budget = quizAnswers[6]?.value || quizAnswers["6"]?.value;
  if (budget === "minimal" || budget === "low") {
    scores.clinical_builder += 3;
    scores.solo_specialist += 2;
  } else if (budget === "significant" || budget === "high") {
    scores.practice_scaler += 3;
  }

  // Q7: Income Goal
  const income = quizAnswers[7]?.value || quizAnswers["7"]?.value;
  if (income === "extra" || income === "supplement") {
    scores.clinical_builder += 2;
    scores.solo_specialist += 2;
  } else if (income === "substantial") {
    scores.practice_scaler += 3;
  }

  // Q8: What doesn't work (constraints)
  const constraints = quizAnswers[8] || quizAnswers["8"] || [];
  if (Array.isArray(constraints)) {
    constraints.forEach((constraint) => {
      if (constraint?.value === "employees") {
        scores.solo_specialist += 2;
        scores.clinical_builder += 1;
      }
      if (constraint?.value === "investment") {
        scores.clinical_builder += 2;
        scores.solo_specialist += 1;
      }
      if (constraint?.value === "marketing") {
        scores.practice_scaler += 1;
      }
    });
  }

  // Q9: Top Challenges
  const challenges = quizAnswers[9] || quizAnswers["9"] || [];
  if (Array.isArray(challenges)) {
    challenges.forEach((challenge) => {
      if (
        challenge?.value === "business_model" ||
        challenge?.value === "validation"
      ) {
        scores.clinical_builder += 1;
      }
      if (challenge?.value === "scaling" || challenge?.value === "systems") {
        scores.practice_scaler += 2;
      }
      if (
        challenge?.value === "time_management" ||
        challenge?.value === "first_clients"
      ) {
        scores.solo_specialist += 1;
      }
    });
  }

  // Q10: Experience Level
  const experience = quizAnswers[10]?.value || quizAnswers["10"]?.value;
  if (experience === "new") {
    scores.clinical_builder += 2;
    scores.solo_specialist += 1;
  } else if (experience === "veteran" || experience === "senior") {
    scores.practice_scaler += 2;
    scores.solo_specialist += 1;
  }

  // Find highest scoring archetype
  let assignedArchetype = "clinical_builder";
  let maxScore = scores.clinical_builder;

  if (scores.practice_scaler > maxScore) {
    assignedArchetype = "practice_scaler";
    maxScore = scores.practice_scaler;
  }
  if (scores.solo_specialist > maxScore) {
    assignedArchetype = "solo_specialist";
  }

  return {
    archetypeId: assignedArchetype,
    archetype: ARCHETYPES[assignedArchetype.toUpperCase()],
    scores,
  };
}

export function getQuizSummary(quizAnswers) {
  // Validate input
  if (!quizAnswers || typeof quizAnswers !== "object") {
    console.error(
      "Invalid quizAnswers provided to getQuizSummary:",
      quizAnswers,
    );
    return {
      stage: "Getting started",
      timeCommitment: "Limited time available",
      budget: "Bootstrap approach",
      incomeGoal: "Supplemental income",
      constraints: [],
      challenges: [],
      experience: "Building expertise",
    };
  }

  // Extract key answers for display in results (handle both numeric and string keys)
  const summary = {
    stage: quizAnswers[3]?.text || quizAnswers["3"]?.text || "Getting started",
    timeCommitment:
      quizAnswers[5]?.text ||
      quizAnswers["5"]?.text ||
      "Limited time available",
    budget:
      quizAnswers[6]?.text || quizAnswers["6"]?.text || "Bootstrap approach",
    incomeGoal:
      quizAnswers[7]?.text || quizAnswers["7"]?.text || "Supplemental income",
    constraints: Array.isArray(quizAnswers[8] || quizAnswers["8"])
      ? (quizAnswers[8] || quizAnswers["8"]).map((c) => c?.text).filter(Boolean)
      : [],
    challenges: Array.isArray(quizAnswers[9] || quizAnswers["9"])
      ? (quizAnswers[9] || quizAnswers["9"]).map((c) => c?.text).filter(Boolean)
      : [],
    experience:
      quizAnswers[10]?.text || quizAnswers["10"]?.text || "Building expertise",
  };

  return summary;
}
