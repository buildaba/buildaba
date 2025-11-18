// Strategic Track Scoring with Threshold-Based Logic
// This implements soft gates and behavioral intelligence per the strategic framework

// Feature flag: Disable strategic scoring temporarily to unblock signup flow
// Set to true to enable strategic scoring (with proper validation)
export const ENABLE_STRATEGIC_SCORING = false;

// Initialize empty match factors for all tracks
function initializeMatchFactors() {
  const tracks = ["PC", "EDU", "OBM", "TH", "SUP", "AS"];
  const factors = {};

  tracks.forEach((track) => {
    factors[track] = {
      buyerPreference: { matched: false, strength: null, label: "" },
      deliveryStyle: { matched: false, strength: null, label: "" },
      timeCommitment: { matched: false, strength: null, label: "" },
      budget: { matched: false, strength: null, label: "" },
      revenueTimeline: { matched: false, strength: null, label: "" },
      credentialing: { matched: false, strength: null, label: "" },
    };
  });

  return factors;
}

// Helper to convert feasibility scores to strength tiers
function getStrengthTier(points) {
  if (points >= 8) return "perfect";
  if (points >= 5) return "good";
  return "weak";
}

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

const TRACK_METADATA = {
  PC: { isClinical: false, launchTime: 30, complexity: "low" },
  EDU: { isClinical: false, launchTime: 90, complexity: "moderate" },
  OBM: { isClinical: false, launchTime: 90, complexity: "moderate" },
  TH: { isClinical: true, launchTime: 180, complexity: "high" },
  SUP: { isClinical: true, launchTime: 30, complexity: "low" },
  AS: { isClinical: true, launchTime: 120, complexity: "high" },
};

// Buyer preference to track mapping (threshold-based)
const BUYER_MATCHES = {
  parents: {
    perfect: ["PC", "TH"],
    good: [],
    weak: ["EDU", "OBM", "SUP", "AS"],
  },
  educators: {
    perfect: ["EDU"],
    good: ["PC"],
    weak: ["OBM", "TH", "SUP", "AS"],
  },
  practice_owners: {
    perfect: ["OBM"],
    good: ["SUP"],
    weak: ["PC", "EDU", "TH", "AS"],
  },
  trainees: {
    perfect: ["SUP"],
    good: ["EDU"],
    weak: ["PC", "OBM", "TH", "AS"],
  },
  multiple: {
    perfect: ["AS"],
    good: ["PC", "EDU"],
    weak: ["OBM", "TH", "SUP"],
  },
};

// Delivery style to track mapping
const DELIVERY_MATCHES = {
  one_on_one: {
    perfect: ["TH", "SUP"],
    good: ["AS"],
    weak: ["PC", "EDU", "OBM"],
  },
  group_training: {
    perfect: ["PC", "EDU"],
    good: [],
    weak: ["OBM", "TH", "SUP", "AS"],
  },
  consulting: {
    perfect: ["OBM"],
    good: ["EDU"],
    weak: ["PC", "TH", "SUP", "AS"],
  },
  project_based: {
    perfect: ["AS"],
    good: ["OBM", "EDU"],
    weak: ["PC", "TH", "SUP"],
  },
};

export function calculateStrategicTrackScores(quizAnswers) {
  try {
    // Initialize scores and match factors
    const scores = {
      PC: 0,
      EDU: 0,
      OBM: 0,
      TH: 0,
      SUP: 0,
      AS: 0,
    };

    const matchFactors = initializeMatchFactors();
    const warnings = [];

    if (!quizAnswers || Object.keys(quizAnswers).length === 0) {
      console.log("[Strategic Scoring] Empty quiz answers, returning defaults");
      return formatResults(scores, warnings, matchFactors);
    }

    // Feature flag: Return legacy scoring with placeholder matchFactors if strategic scoring is disabled
    if (!ENABLE_STRATEGIC_SCORING) {
      console.log(
        "[Strategic Scoring] Strategic scoring disabled, using legacy fallback",
      );

      // Use legacy track scoring for basic recommendations
      // This allows the UI to render without strategic match factors
      return formatResults(scores, warnings, matchFactors);
    }

    console.log(
      "[Strategic Scoring] Processing answers:",
      Object.keys(quizAnswers).length,
      "questions",
    );

    // Extract strategic answers
    const buyerPreference = quizAnswers[11]?.value;
    const deliveryStyle = quizAnswers[12]?.value;
    const hipaaComfort = quizAnswers[13]?.value;
    const speedToRevenue = quizAnswers[14]?.value;
    const credentialingWilling = quizAnswers[15]?.value;
    const experienceLevel = quizAnswers[10]?.value;
    const hoursPerWeek = quizAnswers[5]?.value;
    const budget = quizAnswers[6]?.value;

    // Count how many strategic dimensions have data
    const strategicAnswerCount = [
      buyerPreference,
      deliveryStyle,
      hoursPerWeek,
      budget,
      speedToRevenue,
      credentialingWilling,
    ].filter((v) => v !== undefined && v !== null).length;

    // Warn if missing strategic questions (legacy quiz data)
    if (strategicAnswerCount < 6) {
      warnings.push({
        type: "incomplete_strategic_data",
        severity: "info",
        message: `Limited strategic matching available. ${6 - strategicAnswerCount} question(s) were not answered. For best results, retake the quiz to get personalized match factors.`,
      });
    }

    // Set default "Not answered" labels for all missing strategic dimensions
    // These are defensive defaults applied BEFORE scoring logic to ensure consistent UI
    const tracks = ["PC", "EDU", "OBM", "TH", "SUP", "AS"];

    if (!buyerPreference) {
      tracks.forEach((track) => {
        matchFactors[track].buyerPreference = {
          matched: false,
          strength: null,
          label: "Target buyer preference not specified",
        };
      });
    }

    if (!deliveryStyle) {
      tracks.forEach((track) => {
        matchFactors[track].deliveryStyle = {
          matched: false,
          strength: null,
          label: "Delivery style preference not specified",
        };
      });
    }

    if (!hoursPerWeek) {
      tracks.forEach((track) => {
        matchFactors[track].timeCommitment = {
          matched: false,
          strength: null,
          label: "Time availability not specified",
        };
      });
    }

    if (!budget) {
      tracks.forEach((track) => {
        matchFactors[track].budget = {
          matched: false,
          strength: null,
          label: "Startup budget not specified",
        };
      });
    }

    if (!speedToRevenue) {
      tracks.forEach((track) => {
        matchFactors[track].revenueTimeline = {
          matched: false,
          strength: null,
          label: "Revenue timeline not specified",
        };
      });
    }

    if (!credentialingWilling) {
      tracks.forEach((track) => {
        const isClinical = TRACK_METADATA[track].isClinical;
        matchFactors[track].credentialing = {
          matched: false,
          strength: null,
          label: isClinical
            ? "Requires insurance credentialing (3-6 months)"
            : "No credentialing required",
        };
      });
    }

    // Buyer preference labels for plain language
    const buyerLabels = {
      parents: "Serves parents seeking behavior guidance",
      educators: "Serves educators needing ABA training",
      practice_owners: "Serves practice owners needing operational support",
      trainees: "Serves BCBAs/BCaBAs needing supervision",
      multiple: "Serves diverse client types",
    };

    // STEP 1: Apply buyer preference matching (threshold-based)
    if (buyerPreference && BUYER_MATCHES[buyerPreference]) {
      const matches = BUYER_MATCHES[buyerPreference];
      const label = buyerLabels[buyerPreference] || "Matches your target buyer";

      matches.perfect.forEach((track) => {
        scores[track] += 100;
        matchFactors[track].buyerPreference = {
          matched: true,
          strength: "perfect",
          label,
        };
      });
      matches.good.forEach((track) => {
        scores[track] += 60;
        matchFactors[track].buyerPreference = {
          matched: true,
          strength: "good",
          label,
        };
      });
      matches.weak.forEach((track) => {
        scores[track] += 20;
        matchFactors[track].buyerPreference = {
          matched: true,
          strength: "weak",
          label: "Less aligned with your target buyer",
        };
      });
    }

    // Delivery style labels for plain language
    const deliveryLabels = {
      one_on_one: "Direct 1-on-1 client work",
      group_training: "Group training or workshop format",
      consulting: "Systems/operations consulting",
      project_based: "Project-based assessment work",
    };

    // STEP 2: Apply delivery style matching (threshold-based)
    if (deliveryStyle && DELIVERY_MATCHES[deliveryStyle]) {
      const matches = DELIVERY_MATCHES[deliveryStyle];
      const label =
        deliveryLabels[deliveryStyle] || "Matches your delivery preference";

      matches.perfect.forEach((track) => {
        scores[track] += 80;
        matchFactors[track].deliveryStyle = {
          matched: true,
          strength: "perfect",
          label,
        };
      });
      matches.good.forEach((track) => {
        scores[track] += 40;
        matchFactors[track].deliveryStyle = {
          matched: true,
          strength: "good",
          label,
        };
      });
      matches.weak.forEach((track) => {
        scores[track] += 0;
        matchFactors[track].deliveryStyle = {
          matched: true,
          strength: "weak",
          label: "Less aligned with your delivery preference",
        };
      });
    }

    // STEP 3: Add feasibility scoring from resource questions
    // Hours availability influences track fit
    if (hoursPerWeek) {
      const hourScores = getHoursScores(hoursPerWeek);
      Object.entries(hourScores).forEach(([track, points]) => {
        scores[track] += points;
        const strength = getStrengthTier(points);
        const hoursLabel =
          hoursPerWeek === "<5" || hoursPerWeek === "5-10"
            ? "Works with limited availability"
            : "Matches your time commitment";
        matchFactors[track].timeCommitment = {
          matched: strength !== "weak",
          strength,
          label:
            strength === "weak"
              ? "Requires more time than available"
              : hoursLabel,
        };
      });
    } else {
      // Neutral state for unanswered time question
      ["PC", "EDU", "OBM", "TH", "SUP", "AS"].forEach((track) => {
        matchFactors[track].timeCommitment = {
          matched: false,
          strength: null,
          label: "Time availability not specified",
        };
      });
    }

    // Budget influences track fit
    if (budget) {
      const budgetScores = getBudgetScores(budget);
      Object.entries(budgetScores).forEach(([track, points]) => {
        scores[track] += points;
        const strength = getStrengthTier(points);
        const budgetLabel =
          budget === "minimal" || budget === "low"
            ? "Low startup cost"
            : "Matches your budget level";
        matchFactors[track].budget = {
          matched: strength !== "weak",
          strength,
          label:
            strength === "weak"
              ? "Requires higher startup investment"
              : budgetLabel,
        };
      });
    } else {
      // Neutral state for unanswered budget question
      ["PC", "EDU", "OBM", "TH", "SUP", "AS"].forEach((track) => {
        matchFactors[track].budget = {
          matched: false,
          strength: null,
          label: "Startup budget not specified",
        };
      });
    }

    // Income goal influences track fit (used for revenue timeline matching)
    const incomeGoal = quizAnswers[7]?.value;
    if (incomeGoal) {
      const incomeScores = getIncomeGoalScores(incomeGoal);
      Object.entries(incomeScores).forEach(([track, points]) => {
        scores[track] += points;
      });
    }

    // STEP 4: Add scoring from constraints/challenges (impacts/boosts)
    // Skip strategic questions (11-15) to avoid double-counting
    Object.entries(quizAnswers)
      .forEach(([questionId, answer]) => {
        // Skip strategic questions - already handled in Steps 1-2
        if (["11", "12", "13", "14", "15"].includes(questionId)) return;

        if (Array.isArray(answer)) {
          answer.forEach((option) => {
            // Guard: Skip null/undefined options (e.g., "None of the above" entries)
            if (!option || typeof option !== "object") return;

            if (option.impacts && typeof option.impacts === "object") {
              Object.entries(option.impacts).forEach(([track, impact]) => {
                if (scores[track] !== undefined) {
                  scores[track] = (scores[track] || 0) + impact;
                }
              });
            }
            if (option.boosts && typeof option.boosts === "object") {
              Object.entries(option.boosts).forEach(([track, boost]) => {
                if (scores[track] !== undefined) {
                  scores[track] = (scores[track] || 0) + boost;
                }
              });
            }
          });
        } else if (answer && typeof answer === "object") {
          if (answer.scores && typeof answer.scores === "object") {
            Object.entries(answer.scores).forEach(([track, points]) => {
              if (scores[track] !== undefined) {
                scores[track] = (scores[track] || 0) + points;
              }
            });
          }
        }
      })

      [
        // STEP 5: Apply soft gates (penalties, not hard blocks) + populate match factors

        // Revenue Timeline Matching: Compare speed preference to track launch times
        ("PC", "EDU", "OBM", "TH", "SUP", "AS")
      ].forEach((track) => {
        // Guard: Skip if track metadata is missing (defensive)
        if (!TRACK_METADATA[track]) {
          console.warn(`Missing TRACK_METADATA for track: ${track}`);
          return;
        }

        const launchTime = TRACK_METADATA[track].launchTime;
        let timelineMatched = false;
        let timelineStrength = null;
        let timelineLabel = "Revenue timeline not specified";

        if (speedToRevenue === "asap") {
          if (launchTime <= 60) {
            timelineLabel = "Can launch in 30-60 days";
            timelineMatched = true;
            timelineStrength = "perfect";
          } else {
            timelineLabel = "Typically takes 90-180 days to launch";
            timelineMatched = false;
            timelineStrength = "weak";
          }
        } else if (speedToRevenue === "ninety_days") {
          if (launchTime <= 90) {
            timelineLabel = "Can launch within 90 days";
            timelineMatched = true;
            timelineStrength = "perfect";
          } else {
            timelineLabel = "May take longer than 90 days";
            timelineMatched = false;
            timelineStrength = "weak";
          }
        } else if (
          speedToRevenue === "six_months" ||
          speedToRevenue === "flexible"
        ) {
          timelineLabel = "Flexible timeline works";
          timelineMatched = true;
          timelineStrength = "perfect";
        }

        matchFactors[track].revenueTimeline = {
          matched: timelineMatched,
          strength: timelineStrength,
          label: timelineLabel,
        };
      })

      [
        // Credentialing Matching: Always provide informational context
        ("PC", "EDU", "OBM", "TH", "SUP", "AS")
      ].forEach((track) => {
        // Guard: Skip if track metadata is missing (defensive)
        if (!TRACK_METADATA[track]) {
          console.warn(`Missing TRACK_METADATA for track: ${track}`);
          return;
        }

        const isClinical = TRACK_METADATA[track].isClinical;

        if (credentialingWilling === "no") {
          // User is unwilling to credential - this is a differentiator
          if (isClinical) {
            matchFactors[track].credentialing = {
              matched: false,
              strength: "weak",
              label: "Requires insurance credentialing (3-6 months)",
            };
          } else {
            matchFactors[track].credentialing = {
              matched: true,
              strength: "perfect",
              label: "No credentialing required",
            };
          }
        } else {
          // Willing or unanswered - provide neutral informational context
          if (isClinical) {
            matchFactors[track].credentialing = {
              matched: false,
              strength: null,
              label:
                credentialingWilling === "yes"
                  ? "Requires credentialing (you indicated willingness)"
                  : "Requires insurance credentialing (3-6 months)",
            };
          } else {
            matchFactors[track].credentialing = {
              matched: false,
              strength: null,
              label: "No credentialing required",
            };
          }
        }
      });

    // OBM Experience Gate: Reduce score heavily for new/experienced BCBAs
    if (experienceLevel === "new" || experienceLevel === "experienced") {
      scores.OBM -= 60;
    }

    // HIPAA Comfort Gate: Penalize clinical tracks if uncomfortable
    if (hipaaComfort === "not_comfortable" || hipaaComfort === "unsure") {
      const penalty = hipaaComfort === "not_comfortable" ? 80 : 40;
      scores.TH -= penalty;
      scores.SUP -= penalty;
      scores.AS -= penalty;
    }

    // Speed to Revenue Gate: Penalize slow-launch tracks if urgent
    if (speedToRevenue === "asap") {
      scores.TH -= 40;
      scores.AS -= 40;
      scores.OBM -= 40;
    }

    // Credentialing Gate: Penalize insurance-dependent clinical tracks heavily if unwilling to credential AND needs fast revenue
    // This is a HARD BARRIER - credentialing takes 3-6 months before billing insurance
    let credentialingPenaltyApplied = false;
    if (
      credentialingWilling === "no" &&
      (speedToRevenue === "asap" || speedToRevenue === "ninety_days")
    ) {
      scores.TH -= 80; // Clinical Therapy heavily relies on insurance billing
      scores.AS -= 60; // Assessment Services often uses insurance billing
      credentialingPenaltyApplied = true;
    }

    // Ensure no negative scores before generating warnings
    Object.keys(scores).forEach((track) => {
      scores[track] = Math.max(0, scores[track]);
    });

    // STEP 6: Generate contradiction warnings
    // Hybrid approach: Check both user inputs (hard barriers) AND final rankings (soft contradictions)
    const rankedTracks = Object.entries(scores)
      .map(([code, score]) => ({ code, score }))
      .sort((a, b) => b.score - a.score);
    const top3Codes = rankedTracks.slice(0, 3).map((t) => t.code);

    // OBM Experience Warning: Fire if OBM is in top 3 for non-senior BCBAs
    if (
      top3Codes.includes("OBM") &&
      (experienceLevel === "new" || experienceLevel === "experienced")
    ) {
      warnings.push({
        type: "experience_mismatch",
        track: "OBM",
        severity: "high",
        message:
          "OBM/Clinic Operations typically requires 5+ years of operational leadership experience. Consider building foundational experience with PC or EDU first.",
      });
    }

    // Credentialing Barrier: ALWAYS warn if penalty was applied (hard barrier)
    // This shows even if TH/AS were knocked out of top 3 - user needs to understand WHY
    if (credentialingPenaltyApplied) {
      warnings.push({
        type: "credentialing_barrier",
        track: null,
        severity: "high",
        message: `Clinical Therapy and Assessment Services require insurance credentialing (3-6 months) to be financially viable. Since you need revenue within 30-90 days and indicated you cannot wait for credentialing, we've prioritized faster-launch options like Parent Coaching and Clinical Supervision that don't require insurance billing.`,
      });
    }

    // Fast Revenue Contradiction: Warn if slow-launch tracks appear in top 3 despite ASAP preference
    if (speedToRevenue === "asap") {
      const slowLaunchTracks = ["TH", "AS", "OBM"];
      const slowTracksInTop3 = top3Codes.filter((code) =>
        slowLaunchTracks.includes(code),
      );
      if (slowTracksInTop3.length > 0) {
        const trackNames = {
          TH: "Clinical Therapy",
          AS: "Assessment Services",
          OBM: "OBM Consulting",
        };
        const trackList = slowTracksInTop3
          .map((code) => trackNames[code])
          .join(", ");
        warnings.push({
          type: "timeline_contradiction",
          track: null,
          severity: "medium",
          message: `You need revenue ASAP (30-60 days), but your recommended tracks include ${trackList} which typically take 90-180 days to launch. For faster revenue, prioritize Parent Coaching or Clinical Supervision which can start immediately with minimal overhead.`,
        });
      }
    }

    // Low Time Availability: Warn about high-commitment tracks in top 3
    if (hoursPerWeek === "<5" || hoursPerWeek === "5-10") {
      const highCommitmentTracks = top3Codes.filter((code) =>
        ["TH", "OBM"].includes(code),
      );
      if (highCommitmentTracks.length > 0) {
        warnings.push({
          type: "time_commitment",
          track: null,
          severity: "medium",
          message:
            "Clinical Therapy and OBM typically require 20+ hours/week for success. With limited time availability, consider PC or EDU which can scale to part-time commitment.",
        });
      }
    }

    // HIPAA Discomfort: ALWAYS warn if user is uncomfortable (hard barrier)
    // Show even if clinical tracks were knocked out - user needs to understand WHY
    if (hipaaComfort === "not_comfortable") {
      warnings.push({
        type: "hipaa_contradiction",
        track: null,
        severity: "high",
        message: `You indicated discomfort with HIPAA/PHI compliance. Clinical tracks (Therapy, Supervision, Assessments) require extensive healthcare compliance management, ongoing HIPAA training, and secure systems for Protected Health Information. We've prioritized non-clinical options like Parent Coaching, Education Consulting, or OBM which have minimal HIPAA requirements.`,
      });
    }

    return formatResults(scores, warnings, matchFactors);
  } catch (error) {
    console.error("[Strategic Scoring] Fatal error:", error);
    console.error("Quiz answers that caused error:", quizAnswers);

    // Return safe fallback with empty results
    const emptyScores = { PC: 0, EDU: 0, OBM: 0, TH: 0, SUP: 0, AS: 0 };
    const emptyMatchFactors = initializeMatchFactors();
    const criticalWarning = [
      {
        type: "scoring_error",
        severity: "high",
        message:
          "We encountered an issue calculating your strategic match. These recommendations are based on legacy scoring. Please retake the quiz for accurate strategic recommendations.",
      },
    ];

    return formatResults(emptyScores, criticalWarning, emptyMatchFactors);
  }
}

function formatResults(scores, warnings, matchFactors = {}) {
  const trackArray = Object.entries(scores)
    .map(([code, score]) => {
      // Guard: Ensure all track metadata exists
      if (!TRACK_METADATA[code]) {
        console.error(`Missing TRACK_METADATA for code: ${code}`);
        return null;
      }

      return {
        code,
        slug: TRACK_CODES[code] || code.toLowerCase(),
        name: TRACK_NAMES[code] || code,
        score: Math.max(0, score),
        metadata: TRACK_METADATA[code],
        matchFactors: matchFactors[code] || {},
      };
    })
    .filter((track) => track !== null);

  const sortedTracks = [...trackArray].sort((a, b) => b.score - a.score);
  const maxScore = sortedTracks[0]?.score || 1;

  // Check for all-clinical top 3
  const top3 = sortedTracks.slice(0, 3);
  const allClinical = top3.every(
    (track) => track.metadata && track.metadata.isClinical,
  );
  if (allClinical) {
    warnings.push({
      type: "track_diversity",
      track: null,
      severity: "low",
      message:
        "Your top 3 tracks are all clinical, which means they share similar HIPAA compliance requirements and insurance billing complexity. Consider exploring a non-clinical track like PC or EDU to diversify your revenue streams and reduce regulatory risk.",
    });
  }

  // Tie-aware percentage calculation: Only the first track gets 100%, tied followers get decremented
  // This creates visual differentiation even when underlying scores are identical
  let lastScore = null;
  let tieCount = 0;

  return {
    topTrack: sortedTracks[0]?.name || null,
    secondTrack: sortedTracks[1]?.name || null,
    thirdTrack: sortedTracks[2]?.name || null,
    allTracks: sortedTracks.map((track, index) => {
      // Reset tie counter when score changes
      if (track.score !== lastScore) {
        tieCount = 0;
        lastScore = track.score;
      } else {
        tieCount++;
      }

      // Calculate base percentage
      let percentage = maxScore > 0 ? (track.score / maxScore) * 100 : 0;

      // Apply tie-breaking decrement: 2% per tied position (only for non-first positions)
      if (index > 0 && tieCount > 0) {
        percentage = percentage - tieCount * 2;
      }

      return {
        ...track,
        percentage: Math.max(0, Math.round(percentage)),
      };
    }),
    scores,
    warnings,
  };
}

export function getQuizSummary(quizAnswers) {
  if (!quizAnswers || Object.keys(quizAnswers).length === 0) {
    return {
      state: null,
      hoursPerWeek: null,
      budget: null,
      incomeGoal: null,
      experienceLevel: null,
      constraints: [],
      challenges: [],
      buyerPreference: null,
      deliveryStyle: null,
      hipaaComfort: null,
      speedToRevenue: null,
      credentialingWilling: null,
    };
  }

  return {
    state: quizAnswers[4]?.value || null,
    hoursPerWeek: quizAnswers[5]?.value || null,
    budget: quizAnswers[6]?.value || null,
    incomeGoal: quizAnswers[7]?.value || null,
    constraints: Array.isArray(quizAnswers[8])
      ? quizAnswers[8].map((a) => a.value)
      : [],
    challenges: Array.isArray(quizAnswers[9])
      ? quizAnswers[9].map((a) => a.value)
      : [],
    experienceLevel: quizAnswers[10]?.value || null,
    buyerPreference: quizAnswers[11]?.value || null,
    deliveryStyle: quizAnswers[12]?.value || null,
    hipaaComfort: quizAnswers[13]?.value || null,
    speedToRevenue: quizAnswers[14]?.value || null,
    credentialingWilling: quizAnswers[15]?.value || null,
  };
}

// Feasibility scoring helper functions (reduced to 10 max, favoring strategically matched tracks)
function getHoursScores(hours) {
  const scoreMap = {
    "<5": { PC: 10, EDU: 10, OBM: 2, TH: 1, SUP: 5, AS: 3 },
    "5-10": { PC: 9, EDU: 9, OBM: 5, TH: 2, SUP: 7, AS: 7 },
    "10-20": { PC: 5, EDU: 5, OBM: 9, TH: 5, SUP: 9, AS: 9 },
    "20-30": { PC: 3, EDU: 3, OBM: 7, TH: 10, SUP: 9, AS: 5 },
    "30+": { PC: 2, EDU: 2, OBM: 5, TH: 10, SUP: 9, AS: 3 },
  };
  return scoreMap[hours] || { PC: 5, EDU: 5, OBM: 5, TH: 5, SUP: 5, AS: 5 };
}

function getBudgetScores(budget) {
  const scoreMap = {
    minimal: { PC: 10, EDU: 10, OBM: 3, TH: 1, SUP: 5, AS: 2 },
    low: { PC: 9, EDU: 9, OBM: 5, TH: 2, SUP: 7, AS: 3 },
    moderate: { PC: 5, EDU: 5, OBM: 9, TH: 5, SUP: 9, AS: 7 },
    significant: { PC: 3, EDU: 3, OBM: 9, TH: 10, SUP: 9, AS: 10 },
    high: { PC: 2, EDU: 2, OBM: 7, TH: 10, SUP: 7, AS: 10 },
  };
  return scoreMap[budget] || { PC: 5, EDU: 5, OBM: 5, TH: 5, SUP: 5, AS: 5 };
}

function getIncomeGoalScores(goal) {
  const scoreMap = {
    extra: { PC: 10, EDU: 10, OBM: 3, TH: 2, SUP: 5, AS: 3 },
    supplement: { PC: 7, EDU: 7, OBM: 7, TH: 5, SUP: 7, AS: 7 },
    replace: { PC: 3, EDU: 3, OBM: 9, TH: 7, SUP: 9, AS: 9 },
    growth: { PC: 2, EDU: 2, OBM: 9, TH: 10, SUP: 9, AS: 10 },
    substantial: { PC: 1, EDU: 1, OBM: 7, TH: 10, SUP: 7, AS: 10 },
  };
  return scoreMap[goal] || { PC: 5, EDU: 5, OBM: 5, TH: 5, SUP: 5, AS: 5 };
}

// Maps profile responses (object from database) to quizAnswers array format for scoring
// Expects snake_case keys from database (hours_per_week, buyer_preference, etc.)
export function mapProfileToStrategicAnswers(profile) {
  // Q0-Q3 are qualifier questions (state/archetype/years) - set to null as they're not editable in profile
  // Q4: state, Q5: hours_per_week, Q6: budget, Q7: income_goal
  // Q8: constraints (array), Q9: challenges (array), Q10: experience_level
  // Q11: buyer_preference, Q12: delivery_style, Q13: hipaa_comfort, Q14: speed_to_revenue, Q15: credentialing_willing

  const answers = new Array(16).fill(null);

  // Q0-Q3: Qualifier questions (not in profile)
  answers[0] = null;
  answers[1] = null;
  answers[2] = null;
  answers[3] = null;

  // Q4-Q10: Core resource/background questions (snake_case keys from database)
  answers[4] = profile.state ? { value: profile.state } : null;
  answers[5] = profile.hours_per_week
    ? { value: profile.hours_per_week }
    : null;
  answers[6] = profile.budget ? { value: profile.budget } : null;
  answers[7] = profile.income_goal ? { value: profile.income_goal } : null;
  answers[8] = Array.isArray(profile.constraints)
    ? profile.constraints.map((c) => ({ value: c }))
    : [];
  answers[9] = Array.isArray(profile.challenges)
    ? profile.challenges.map((c) => ({ value: c }))
    : [];
  answers[10] = profile.experience_level
    ? { value: profile.experience_level }
    : null;

  // Q11-Q15: Strategic questions (snake_case keys from database)
  answers[11] = profile.buyer_preference
    ? { value: profile.buyer_preference }
    : null;
  answers[12] = profile.delivery_style
    ? { value: profile.delivery_style }
    : null;
  answers[13] = profile.hipaa_comfort ? { value: profile.hipaa_comfort } : null;
  answers[14] = profile.speed_to_revenue
    ? { value: profile.speed_to_revenue }
    : null;
  answers[15] = profile.credentialing_willing
    ? { value: profile.credentialing_willing }
    : null;

  return answers;
}
