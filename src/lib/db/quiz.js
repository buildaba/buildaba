import { supabase } from "../supabase";
import { tracks } from "../../data/tracks";
import { calculateStrategicTrackScores } from "../../utils/strategicScoring";
import { logger } from "../../utils/logger";

export async function saveQuizResponses(userId, responses) {
  if (!userId) {
    const error = new Error("User ID is required to save quiz responses");
    logger.error("Validation error:", error.message);
    throw error;
  }

  if (!responses || typeof responses !== "object") {
    const error = new Error("Invalid responses object provided");
    logger.error("Validation error:", error.message);
    throw error;
  }

  try {
    const { data, error } = await supabase
      .from("quiz_responses")
      .upsert(
        {
          user_id: userId,
          state: responses.state || null,
          hours_per_week: responses.hoursPerWeek || null,
          budget: responses.budget || null,
          income_goal: responses.incomeGoal || null,
          experience_level: responses.experienceLevel || null,
          constraints: Array.isArray(responses.constraints)
            ? responses.constraints
            : [],
          challenges: Array.isArray(responses.challenges)
            ? responses.challenges
            : [],
          buyer_preference: responses.buyerPreference || null,
          delivery_style: responses.deliveryStyle || null,
          hipaa_comfort: responses.hipaaComfort || null,
          speed_to_revenue: responses.speedToRevenue || null,
          credentialing_willing: responses.credentialingWilling || null,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id",
        },
      )
      .select()
      .single();

    if (error) {
      logger.error("Database error saving quiz responses:", {
        userId,
        errorCode: error.code,
        errorMessage: error.message,
        errorDetails: error.details,
      });
      throw new Error(
        "Unable to save your quiz responses. Please try again or contact support if the problem persists.",
      );
    }

    logger.info("Quiz responses saved successfully for user:", userId);
    return data;
  } catch (error) {
    if (error.message?.includes("Unable to save")) {
      throw error;
    }
    logger.error("Unexpected error saving quiz responses:", error);
    throw new Error(
      "An unexpected error occurred while saving your quiz. Please try again.",
    );
  }
}

export async function getQuizResponses(userId) {
  if (!userId) {
    const error = new Error("User ID is required to fetch quiz responses");
    logger.error("Validation error:", error.message);
    throw error;
  }

  try {
    const { data, error } = await supabase
      .from("quiz_responses")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (error && error.code !== "PGRST116") {
      logger.error("Database error fetching quiz responses:", {
        userId,
        errorCode: error.code,
        errorMessage: error.message,
      });
      return null;
    }

    // Auto-create empty record if none exists
    if (!data) {
      const { data: newData, error: createError } = await supabase
        .from("quiz_responses")
        .insert({
          user_id: userId,
          constraints: [],
          challenges: [],
        })
        .select()
        .single();

      if (createError) {
        logger.error("Error creating quiz responses:", createError);
        return null;
      }

      return newData;
    }

    return data;
  } catch (error) {
    logger.error("Unexpected error fetching quiz responses:", error);
    return null;
  }
}

export async function saveTrackScores(userId, scores) {
  if (!userId) {
    const error = new Error("User ID is required to save track scores");
    logger.error("Validation error:", error.message);
    throw error;
  }

  if (!scores || typeof scores !== "object") {
    const error = new Error("Invalid scores object provided");
    logger.error("Validation error:", error.message);
    throw error;
  }

  try {
    const { data, error } = await supabase
      .from("track_scores")
      .upsert(
        {
          user_id: userId,
          top_track: scores.topTrack || null,
          second_track: scores.secondTrack || null,
          third_track: scores.thirdTrack || null,
          scores: {
            allTracks: Array.isArray(scores.allTracks) ? scores.allTracks : [],
          },
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id",
        },
      )
      .select()
      .single();

    if (error) {
      logger.error("Database error saving track scores:", {
        userId,
        errorCode: error.code,
        errorMessage: error.message,
        errorDetails: error.details,
      });
      throw new Error(`Failed to save track scores: ${error.message}`);
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Failed to save")) {
      throw error;
    }
    logger.error("Unexpected error saving track scores:", error);
    throw new Error("An unexpected error occurred while saving track scores");
  }
}

export async function getTrackScores(userId) {
  if (!userId) {
    const error = new Error("User ID is required to fetch track scores");
    logger.error("Validation error:", error.message);
    throw error;
  }

  try {
    const { data, error } = await supabase
      .from("track_scores")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (error && error.code !== "PGRST116") {
      logger.error("Database error fetching track scores:", {
        userId,
        errorCode: error.code,
        errorMessage: error.message,
      });
      throw new Error(`Failed to fetch track scores: ${error.message}`);
    }

    // Auto-create empty record if none exists
    if (!data) {
      const { data: newData, error: createError } = await supabase
        .from("track_scores")
        .insert({
          user_id: userId,
          scores: { allTracks: [] },
        })
        .select()
        .single();

      if (createError) {
        logger.error("Error creating track scores:", createError);
        return null;
      }

      return newData;
    }

    // Compatibility layer: transform legacy data format to new format
    if (data && data.scores) {
      // Check if this is legacy format (has allScores object instead of allTracks array)
      if (data.scores.allScores && !data.scores.allTracks) {
        logger.log("Converting legacy track scores format");

        // Build allTracks array from legacy allScores object
        const trackCodeToData = {};
        tracks.forEach((track) => {
          trackCodeToData[track.code] = { ...track };
        });

        const allTracks = Object.entries(data.scores.allScores)
          .sort(([, a], [, b]) => b - a)
          .map(([code, score]) => ({
            ...trackCodeToData[code],
            score,
          }));

        data.scores = { allTracks };
      }
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Failed to fetch")) {
      throw error;
    }
    logger.error("Unexpected error fetching track scores:", error);
    return null;
  }
}

export async function getQuizResultId(userId) {
  if (!userId) {
    const error = new Error("User ID is required to fetch quiz result ID");
    logger.error("Validation error:", error.message);
    throw error;
  }

  try {
    const { data, error } = await supabase
      .from("quiz_results")
      .select("id")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== "PGRST116") {
      logger.error("Database error fetching quiz result ID:", {
        userId,
        errorCode: error.code,
        errorMessage: error.message,
      });
      throw new Error(`Failed to fetch quiz result ID: ${error.message}`);
    }

    return data?.id || null;
  } catch (error) {
    if (error.message?.includes("Failed to fetch")) {
      throw error;
    }
    logger.error("Unexpected error fetching quiz result ID:", error);
    return null;
  }
}

export async function saveProgress(userId, progress) {
  if (!userId) {
    const error = new Error("User ID is required to save progress");
    logger.error("Validation error:", error.message);
    throw error;
  }

  if (!progress || typeof progress !== "object") {
    const error = new Error("Invalid progress object provided");
    logger.error("Validation error:", error.message);
    throw error;
  }

  try {
    const { data, error } = await supabase
      .from("progress_states")
      .upsert(
        {
          user_id: userId,
          completed_milestones: Array.isArray(progress.completedMilestones)
            ? progress.completedMilestones
            : [],
          progress_percentage:
            typeof progress.progressPercentage === "number"
              ? progress.progressPercentage
              : 0,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id",
        },
      )
      .select()
      .single();

    if (error) {
      logger.error("Database error saving progress:", {
        userId,
        errorCode: error.code,
        errorMessage: error.message,
        errorDetails: error.details,
      });
      throw new Error(`Failed to save progress: ${error.message}`);
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Failed to save")) {
      throw error;
    }
    logger.error("Unexpected error saving progress:", error);
    throw new Error("An unexpected error occurred while saving progress");
  }
}

export async function getProgress(userId) {
  if (!userId) {
    const error = new Error("User ID is required to fetch progress");
    logger.error("Validation error:", error.message);
    throw error;
  }

  try {
    const { data, error } = await supabase
      .from("progress_states")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (error && error.code !== "PGRST116") {
      logger.error("Database error fetching progress:", {
        userId,
        errorCode: error.code,
        errorMessage: error.message,
      });
      throw new Error(`Failed to fetch progress: ${error.message}`);
    }

    // Auto-create empty record if none exists
    if (!data) {
      const { data: newData, error: createError } = await supabase
        .from("progress_states")
        .insert({
          user_id: userId,
          completed_milestones: [],
          progress_percentage: 0,
        })
        .select()
        .single();

      if (createError) {
        logger.error("Error creating progress state:", createError);
        return null;
      }

      return newData;
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Failed to fetch")) {
      throw error;
    }
    logger.error("Unexpected error fetching progress:", error);
    return null;
  }
}

// Save quiz data from localStorage to database after signup
export async function saveQuizDataToDatabase(userId) {
  try {
    // Guard against server-side execution where localStorage is undefined
    if (typeof window === "undefined" || !window.localStorage) {
      logger.log("localStorage not available (server-side execution)");
      return;
    }

    const quizDataRaw = localStorage.getItem("quizAnswers");
    if (!quizDataRaw) {
      logger.log("No quiz data found in localStorage");
      return;
    }

    const quizData = JSON.parse(quizDataRaw);
    logger.log("Saving quiz data for user:", userId);

    if (quizData.answers && typeof quizData.answers === "object") {
      const answers = quizData.answers;

      const normalizeMultiSelect = (answer) => {
        if (!answer) return [];
        if (Array.isArray(answer)) return answer;
        if (typeof answer === "object") return Object.values(answer);
        return [];
      };

      const quizResponses = {
        user_id: userId,
        state: answers["4"]?.value || null,
        business_stage: answers["2"]?.value || null,
        hours_per_week: answers["5"]?.value || null,
        budget: answers["6"]?.value || null,
        income_goal: answers["7"]?.value || null,
        constraints: normalizeMultiSelect(answers["8"]),
        challenges: normalizeMultiSelect(answers["9"]),
        experience_level: answers["10"]?.value || null,
        buyer_preference: answers["11"]?.value || null,
        delivery_style: answers["12"]?.value || null,
        hipaa_comfort: answers["13"]?.value || null,
        speed_to_revenue: answers["14"]?.value || null,
        credentialing_willing: answers["15"]?.value || null,
        updated_at: new Date().toISOString(),
      };

      const { error: quizError } = await supabase
        .from("quiz_responses")
        .upsert(quizResponses, { onConflict: "user_id" });

      if (quizError) {
        logger.error("Error saving quiz responses:", quizError);
      } else {
        logger.log("Quiz responses saved successfully");
      }
    }

    // Convert quizData to array format expected by strategicScoring
    const quizAnswersArray = [];
    if (quizData.answers) {
      // Convert object with string keys to array indexed by question ID
      Object.keys(quizData.answers).forEach((qId) => {
        const questionIndex = parseInt(qId, 10);
        quizAnswersArray[questionIndex] = quizData.answers[qId];
      });
    }

    // Use new strategic scoring instead of legacy calculateScores
    const scoreData = calculateStrategicTrackScores(quizAnswersArray);

    const trackScores = {
      user_id: userId,
      top_track: scoreData.topTrack,
      second_track: scoreData.secondTrack,
      third_track: scoreData.thirdTrack,
      scores: { allTracks: scoreData.allTracks },
      updated_at: new Date().toISOString(),
    };

    const { error: scoresError } = await supabase
      .from("track_scores")
      .upsert(trackScores, { onConflict: "user_id" });

    if (scoresError) {
      logger.error("Error saving track scores:", scoresError);
    } else {
      logger.log("Track scores saved successfully");
    }

    const progressState = {
      user_id: userId,
      completed_milestones: ["assessment_completed"],
      progress_percentage: 30,
      updated_at: new Date().toISOString(),
    };

    const { error: progressError } = await supabase
      .from("progress_states")
      .upsert(progressState, { onConflict: "user_id" });

    if (progressError) {
      logger.error("Error creating progress state:", progressError);
    } else {
      logger.log("Progress state created successfully");
    }

    // Auto-create practice_setup_profile to ensure it always exists
    // Extract state from quiz data (question 4)
    const stateValue = quizData.answers?.["4"]?.value || null;
    
    const practiceSetupProfile = {
      user_id: userId,
      state: stateValue,
      completed_steps: [],
      updated_at: new Date().toISOString(),
    };

    const { error: profileError } = await supabase
      .from("practice_setup_profile")
      .upsert(practiceSetupProfile, { onConflict: "user_id" });

    if (profileError) {
      logger.error("Error creating practice setup profile:", profileError);
    } else {
      logger.log("Practice setup profile created successfully");
    }

    // Update pending quiz_results record to link it to the authenticated user
    const pendingResultId = localStorage.getItem("pendingQuizResultId");
    if (pendingResultId) {
      logger.log("Linking quiz result to authenticated user:", pendingResultId);
      const { error: resultError } = await supabase
        .from("quiz_results")
        .update({ user_id: userId })
        .eq("id", pendingResultId)
        .is("user_id", null); // Only update if currently anonymous
      
      if (resultError) {
        logger.error("Error linking quiz result to user:", resultError);
      } else {
        logger.log("Quiz result successfully linked to user");
      }
    }

    localStorage.removeItem("quizAnswers");
    logger.log("Quiz data saved and cleared from localStorage");
  } catch (error) {
    logger.error("Error in saveQuizDataToDatabase:", error);
    throw error;
  }
}
