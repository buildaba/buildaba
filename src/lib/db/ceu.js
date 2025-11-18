import { supabase } from "../supabase";
import { logger } from "../../utils/logger";

// =====================================================
// CERTIFICATION CYCLES
// =====================================================

/**
 * Get user's current certification cycle
 */
export async function getCurrentCycle(userId) {
  const { data, error } = await supabase
    .from("certification_cycles")
    .select("*")
    .eq("user_id", userId)
    .eq("is_current", true)
    .single();

  if (error && error.code !== "PGRST116") {
    // PGRST116 = not found
    logger.error("Error fetching current cycle:", error);
    return null;
  }

  return data;
}

/**
 * Create a new certification cycle for a user
 */
export async function createCycle(userId, cycleData) {
  try {
    const { data, error } = await supabase
      .from("certification_cycles")
      .insert({
        user_id: userId,
        credential_type: cycleData.credential_type || "BACB_BCBA",
        credential_name: cycleData.credential_name || "BCBA Certification",
        start_date: cycleData.start_date,
        end_date: cycleData.end_date,
        is_current: true,
      })
      .select()
      .single();

    if (error) {
      logger.error("Error creating cycle:", error);
      throw new Error(
        "Unable to create certification cycle. Please check your dates and try again.",
      );
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Unable to create")) {
      throw error;
    }
    logger.error("Unexpected error creating cycle:", error);
    throw new Error(
      "An unexpected error occurred while creating your certification cycle.",
    );
  }
}

/**
 * Get all certification cycles for a user
 */
export async function getAllCycles(userId) {
  const { data, error } = await supabase
    .from("certification_cycles")
    .select("*")
    .eq("user_id", userId)
    .order("start_date", { ascending: false });

  if (error) {
    logger.error("Error fetching cycles:", error);
    return [];
  }

  return data;
}

// =====================================================
// CEU ENTRIES
// =====================================================

/**
 * Get all CEU entries for a specific cycle
 */
export async function getCEUEntries(cycleId) {
  const { data, error } = await supabase
    .from("ceu_entries")
    .select("*")
    .eq("cycle_id", cycleId)
    .order("date_completed", { ascending: false });

  if (error) {
    logger.error("Error fetching CEU entries:", error);
    return [];
  }

  return data;
}

/**
 * Create a new CEU entry
 */
export async function createCEUEntry(userId, cycleId, entryData) {
  try {
    const { data, error } = await supabase
      .from("ceu_entries")
      .insert({
        user_id: userId,
        cycle_id: cycleId,
        course_name: entryData.course_name,
        provider_name: entryData.provider_name,
        ace_provider_number: entryData.ace_provider_number || null,
        instructor_name: entryData.instructor_name || null,
        date_completed: entryData.date_completed,
        hours: entryData.hours,
        category: entryData.category,
        learning_objectives: entryData.learning_objectives || null,
        notes: entryData.notes || null,
      })
      .select()
      .single();

    if (error) {
      logger.error("Error creating CEU entry:", error);
      throw new Error(
        "Unable to save your CEU entry. Please verify all required fields and try again.",
      );
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Unable to save")) {
      throw error;
    }
    logger.error("Unexpected error creating CEU entry:", error);
    throw new Error(
      "An unexpected error occurred while saving your CEU entry.",
    );
  }
}

/**
 * Update an existing CEU entry
 */
export async function updateCEUEntry(entryId, updates) {
  try {
    const { data, error } = await supabase
      .from("ceu_entries")
      .update(updates)
      .eq("id", entryId)
      .select()
      .single();

    if (error) {
      logger.error("Error updating CEU entry:", error);
      throw new Error("Unable to update your CEU entry. Please try again.");
    }

    return data;
  } catch (error) {
    if (error.message?.includes("Unable to update")) {
      throw error;
    }
    logger.error("Unexpected error updating CEU entry:", error);
    throw new Error(
      "An unexpected error occurred while updating your CEU entry.",
    );
  }
}

/**
 * Delete a CEU entry
 */
export async function deleteCEUEntry(entryId) {
  try {
    const { error } = await supabase
      .from("ceu_entries")
      .delete()
      .eq("id", entryId);

    if (error) {
      logger.error("Error deleting CEU entry:", error);
      throw new Error("Unable to delete your CEU entry. Please try again.");
    }

    return true;
  } catch (error) {
    if (error.message?.includes("Unable to delete")) {
      throw error;
    }
    logger.error("Unexpected error deleting CEU entry:", error);
    throw new Error(
      "An unexpected error occurred while deleting your CEU entry.",
    );
  }
}

// =====================================================
// CEU PROGRESS CALCULATIONS
// =====================================================

/**
 * Calculate CEU progress for a certification cycle
 */
export function calculateCEUProgress(entries, cycle) {
  const progress = {
    total_hours: 0,
    ethics_hours: 0,
    supervision_hours: 0,
    cultural_responsiveness_hours: 0,
    general_hours: 0,
    total_entries: entries.length,
  };

  entries.forEach((entry) => {
    const hours = parseFloat(entry.hours);
    progress.total_hours += hours;

    switch (entry.category) {
      case "ethics":
        progress.ethics_hours += hours;
        break;
      case "supervision":
        progress.supervision_hours += hours;
        break;
      case "cultural_responsiveness":
        progress.cultural_responsiveness_hours += hours;
        break;
      case "general":
        progress.general_hours += hours;
        break;
    }
  });

  // Calculate progress percentages
  const required = {
    total: cycle?.required_total_hours || 32,
    ethics: cycle?.required_ethics_hours || 4,
    supervision: cycle?.required_supervision_hours || 3,
    cultural_responsiveness: cycle?.required_cultural_responsiveness_hours || 2,
  };

  progress.total_progress = Math.min(
    (progress.total_hours / required.total) * 100,
    100,
  );
  progress.ethics_progress = Math.min(
    (progress.ethics_hours / required.ethics) * 100,
    100,
  );
  progress.supervision_progress = Math.min(
    (progress.supervision_hours / required.supervision) * 100,
    100,
  );
  progress.cultural_responsiveness_progress = Math.min(
    (progress.cultural_responsiveness_hours /
      required.cultural_responsiveness) *
      100,
    100,
  );

  // Check for missing categories
  progress.missing_categories = [];
  if (progress.ethics_hours < required.ethics) {
    progress.missing_categories.push("ethics");
  }
  if (progress.supervision_hours < required.supervision) {
    progress.missing_categories.push("supervision");
  }
  if (
    progress.cultural_responsiveness_hours < required.cultural_responsiveness
  ) {
    progress.missing_categories.push("cultural_responsiveness");
  }
  if (progress.total_hours < required.total) {
    progress.missing_categories.push("general");
  }

  progress.is_complete = progress.missing_categories.length === 0;
  progress.required = required;

  return progress;
}

/**
 * Calculate days until certification renewal
 */
export function getDaysUntilRenewal(endDate) {
  if (!endDate) return null;

  const end = new Date(endDate);
  const today = new Date();
  const diffTime = end - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

/**
 * Export CEU entries to CSV format
 */
export function exportCEUToCSV(entries, cycle) {
  const headers = [
    "Course Name",
    "Provider",
    "ACE Provider #",
    "Instructor",
    "Date Completed",
    "Hours",
    "Category",
    "Learning Objectives",
    "Notes",
  ];

  const rows = entries.map((entry) => [
    entry.course_name,
    entry.provider_name,
    entry.ace_provider_number || "",
    entry.instructor_name || "",
    entry.date_completed,
    entry.hours,
    entry.category,
    entry.learning_objectives || "",
    entry.notes || "",
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n");

  return csvContent;
}

/**
 * Download CSV file
 */
export function downloadCSV(csvContent, filename = "ceu_entries.csv") {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// =====================================================
// CATEGORY HELPERS
// =====================================================

export const CEU_CATEGORIES = {
  ethics: {
    id: "ethics",
    label: "Ethics",
    color: "purple",
    description: "Professional ethics and conduct",
  },
  supervision: {
    id: "supervision",
    label: "Supervision",
    color: "blue",
    description: "Supervising BCaBAs, RBTs, and trainees",
  },
  cultural_responsiveness: {
    id: "cultural_responsiveness",
    label: "Cultural Responsiveness",
    color: "green",
    description: "Diversity, equity, and cultural competence",
  },
  general: {
    id: "general",
    label: "General",
    color: "gray",
    description: "General ABA continuing education",
  },
};

export function getCategoryLabel(categoryId) {
  return CEU_CATEGORIES[categoryId]?.label || categoryId;
}

export function getCategoryColor(categoryId) {
  return CEU_CATEGORIES[categoryId]?.color || "gray";
}
