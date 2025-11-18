import { supabase } from "../supabase";
import { logger } from "../../utils/logger";

export async function getComplianceContent(state, category = null) {
  try {
    let query = supabase
      .from("compliance_content")
      .select("*")
      .eq("state", state)
      .eq("status", "active")
      .order("content_version", { ascending: false });

    if (category) {
      query = query.eq("category", category).limit(1).single();
    }

    const { data, error } = await query;

    if (error && error.code !== "PGRST116") {
      logger.error("Error fetching compliance content:", error);
      throw new Error(
        "Unable to load compliance information for your state. Please try again later.",
      );
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Unable to load")) {
      throw error;
    }
    logger.error("Unexpected error fetching compliance content:", error);
    throw new Error(
      "An unexpected error occurred while loading compliance content.",
    );
  }
}

export async function getPracticeSetupProfile(userId) {
  try {
    const { data, error } = await supabase
      .from("practice_setup_profile")
      .select("*")
      .eq("user_id", userId)
      .single();

    if (error && error.code !== "PGRST116") {
      logger.error("Error fetching practice setup profile:", error);
      return null;
    }

    return data;
  } catch (error) {
    logger.error("Unexpected error fetching practice setup profile:", error);
    return null;
  }
}

export async function savePracticeSetupProfile(userId, profileData) {
  try {
    const { data, error } = await supabase
      .from("practice_setup_profile")
      .upsert(
        {
          user_id: userId,
          ...profileData,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id",
        },
      )
      .select()
      .single();

    if (error) {
      logger.error("Error saving practice setup profile:", error);
      throw new Error(
        "Unable to save your practice setup profile. Please try again.",
      );
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Unable to save")) {
      throw error;
    }
    logger.error("Unexpected error saving practice setup profile:", error);
    throw new Error("An unexpected error occurred while saving your profile.");
  }
}

export async function updateCompletedSteps(userId, stepId) {
  try {
    // First, ensure profile exists or create it
    let profile = await getPracticeSetupProfile(userId);
    if (!profile) {
      profile = await savePracticeSetupProfile(userId, { completed_steps: [] });
    }

    const currentSteps = profile?.completed_steps || [];

    const newSteps = currentSteps.includes(stepId)
      ? currentSteps.filter((id) => id !== stepId)
      : [...currentSteps, stepId];

    const { data, error } = await supabase
      .from("practice_setup_profile")
      .upsert(
        {
          user_id: userId,
          completed_steps: newSteps,
          updated_at: new Date().toISOString(),
        },
        {
          onConflict: "user_id",
        },
      )
      .select()
      .single();

    if (error) {
      logger.error("Error updating completed steps:", error);
      throw new Error("Unable to update your progress. Please try again.");
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Unable to update")) {
      throw error;
    }
    logger.error("Unexpected error updating completed steps:", error);
    throw new Error(
      "An unexpected error occurred while updating your progress.",
    );
  }
}

export async function trackAffiliateClick(userId, affiliateType, provider) {
  try {
    const { data, error } = await supabase
      .from("affiliate_tracking")
      .insert({
        user_id: userId || null,
        affiliate_type: affiliateType,
        provider: provider,
        clicked_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) {
      logger.error("Error tracking affiliate click:", error);
      return null;
    }

    return data;
  } catch (error) {
    logger.error("Unexpected error tracking affiliate click:", error);
    return null;
  }
}

export async function markAffiliateConversion(
  trackingId,
  commissionValue = null,
) {
  try {
    const { data, error } = await supabase
      .from("affiliate_tracking")
      .update({
        converted: true,
        conversion_date: new Date().toISOString(),
        commission_value: commissionValue,
      })
      .eq("id", trackingId)
      .select()
      .single();

    if (error) {
      logger.error("Error marking affiliate conversion:", error);
      return null;
    }

    return data;
  } catch (error) {
    logger.error("Unexpected error marking affiliate conversion:", error);
    return null;
  }
}

export async function getAllComplianceCategories(state) {
  try {
    const { data, error } = await supabase
      .from("compliance_content")
      .select("category, title, last_verified_date")
      .eq("state", state)
      .eq("status", "active")
      .order("category");

    if (error) {
      logger.error("Error fetching compliance categories:", error);
      return [];
    }

    return data;
  } catch (error) {
    logger.error("Unexpected error fetching compliance categories:", error);
    return [];
  }
}

// ============================================
// Hierarchical Compliance System Functions
// ============================================

export async function getSystemContent(state, system, userTier = "free") {
  try {
    let query = supabase
      .from("compliance_content")
      .select("*")
      .eq("state", state)
      .eq("system", system)
      .eq("status", "active");

    // Enforce tier-based access control
    if (userTier !== "paid") {
      query = query.eq("tier_requirement", "free");
    }

    const { data, error } = await query.order("section").order("display_order");

    if (error) {
      logger.error(`Error fetching ${system} content:`, error);
      return [];
    }

    return data;
  } catch (error) {
    logger.error(`Unexpected error fetching ${system} content:`, error);
    return [];
  }
}

export async function getSectionContent(
  state,
  system,
  section,
  userTier = "free",
) {
  try {
    // First check if this section requires paid tier
    const { data: sectionInfo, error: checkError } = await supabase
      .from("compliance_content")
      .select("tier_requirement")
      .eq("state", state)
      .eq("system", system)
      .eq("section", section)
      .eq("status", "active")
      .limit(1)
      .single();

    if (checkError && checkError.code !== "PGRST116") {
      logger.error(`Error checking section ${section} tier:`, checkError);
      return [];
    }

    // If section requires paid tier and user is not paid, deny access
    if (sectionInfo?.tier_requirement === "paid" && userTier !== "paid") {
      logger.warn(`Access denied: Section ${section} requires paid tier`);
      return [];
    }

    const { data, error } = await supabase
      .from("compliance_content")
      .select("*")
      .eq("state", state)
      .eq("system", system)
      .eq("section", section)
      .eq("status", "active")
      .order("display_order");

    if (error) {
      logger.error(`Error fetching section ${section} content:`, error);
      return [];
    }

    return data;
  } catch (error) {
    logger.error(
      `Unexpected error fetching section ${section} content:`,
      error,
    );
    return [];
  }
}

export async function getSystemSections(state, system) {
  try {
    const { data, error } = await supabase
      .from("compliance_content")
      .select("section, tier_requirement")
      .eq("state", state)
      .eq("system", system)
      .eq("status", "active")
      .order("display_order");

    if (error) {
      logger.error(`Error fetching ${system} sections:`, error);
      return [];
    }

    // Get unique sections with their tier requirements
    const uniqueSections = {};
    data.forEach((item) => {
      if (!uniqueSections[item.section]) {
        uniqueSections[item.section] = item.tier_requirement;
      }
    });

    return Object.keys(uniqueSections).map((section) => ({
      section,
      tier_requirement: uniqueSections[section],
    }));
  } catch (error) {
    logger.error(`Unexpected error fetching ${system} sections:`, error);
    return [];
  }
}

export async function getSystemProgress(
  userId,
  state,
  system,
  userTier = "free",
) {
  const setupProfile = await getPracticeSetupProfile(userId);
  const completedSteps = setupProfile?.completed_steps || [];

  // Only get content user has access to
  const systemContent = await getSystemContent(state, system, userTier);

  let totalSteps = 0;
  let completedCount = 0;

  systemContent.forEach((category) => {
    if (category.content_json?.steps) {
      const steps = category.content_json.steps;
      totalSteps += steps.length;
      completedCount += steps.filter((step) =>
        completedSteps.includes(step.id),
      ).length;
    }
  });

  return {
    total: totalSteps,
    completed: completedCount,
    percent:
      totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0,
  };
}

export async function getSectionProgress(
  userId,
  state,
  system,
  section,
  userTier = "free",
) {
  const setupProfile = await getPracticeSetupProfile(userId);
  const completedSteps = setupProfile?.completed_steps || [];

  // Only get content user has access to
  const sectionContent = await getSectionContent(
    state,
    system,
    section,
    userTier,
  );

  let totalSteps = 0;
  let completedCount = 0;

  sectionContent.forEach((category) => {
    if (category.content_json?.steps) {
      const steps = category.content_json.steps;
      totalSteps += steps.length;
      completedCount += steps.filter((step) =>
        completedSteps.includes(step.id),
      ).length;
    }
  });

  return {
    total: totalSteps,
    completed: completedCount,
    percent:
      totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0,
  };
}
