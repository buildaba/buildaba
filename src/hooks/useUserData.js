import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import {
  getQuizResponses,
  getTrackScores,
  getProgress,
  saveProgress,
  saveQuizResponses,
  saveTrackScores,
} from "../lib/db/quiz";
import {
  getPracticeSetupProfile,
  savePracticeSetupProfile,
  updateCompletedSteps,
} from "../lib/db/launchAssistant";
import {
  getAllCycles,
  getCurrentCycle,
  getCEUEntries,
  createCycle,
  createCEUEntry,
  updateCEUEntry,
  deleteCEUEntry,
} from "../lib/db/ceu";

export function useUserProfile() {
  const { user, profile, loading: authLoading } = useAuth();

  return {
    data: profile,
    isLoading: authLoading,
    error: null,
    userId: user?.id,
  };
}

export function useUserMembership() {
  const { userTier, loading: authLoading } = useAuth();

  return {
    data: { tier: userTier },
    isLoading: authLoading,
    tier: userTier,
  };
}

export function useQuizResponses() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["quizResponses", user?.id],
    queryFn: () => getQuizResponses(user.id),
    enabled: !!user?.id,
    staleTime: 10 * 60 * 1000,
  });
}

export function useTrackScores() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["trackScores", user?.id],
    queryFn: () => getTrackScores(user.id),
    enabled: !!user?.id,
    staleTime: 10 * 60 * 1000,
  });
}

export function usePracticeSetupProfile() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["practiceSetupProfile", user?.id],
    queryFn: async () => {
      let profile = await getPracticeSetupProfile(user.id);

      // Auto-create profile if it doesn't exist
      if (!profile) {
        profile = await savePracticeSetupProfile(user.id, {
          completed_steps: [],
        });
      }

      return profile || { completed_steps: [] };
    },
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useProgress() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["progress", user?.id],
    queryFn: () => getProgress(user.id),
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCertificationCycles() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["certificationCycles", user?.id],
    queryFn: () => getAllCycles(user.id),
    enabled: !!user?.id,
    staleTime: 10 * 60 * 1000,
  });
}

export function useCurrentCycle() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["currentCycle", user?.id],
    queryFn: () => getCurrentCycle(user.id),
    enabled: !!user?.id,
    staleTime: 10 * 60 * 1000,
  });
}

export function useCEUEntries(cycleId) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["ceuEntries", cycleId],
    queryFn: () => getCEUEntries(cycleId),
    enabled: !!user?.id && !!cycleId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdatePracticeProfile() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (profileData) => savePracticeSetupProfile(user.id, profileData),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["practiceSetupProfile", user.id],
      });
    },
  });
}

// NOTE: This mutation uses a read-modify-write pattern which creates a theoretical
// race condition if users rapidly click multiple checkboxes simultaneously (within ~100ms).
// Mitigation: UI disables all checkboxes while mutation is pending + optimistic UI with rollback.
// Future improvement: Use Supabase RPC with Postgres array operators for atomic updates.
export function useUpdateCompletedSteps() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (stepId) => updateCompletedSteps(user.id, stepId),

    // Optimistic update: update UI immediately
    onMutate: async (stepId) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({
        queryKey: ["practiceSetupProfile", user.id],
      });

      // Snapshot the previous value
      const previousProfile = queryClient.getQueryData([
        "practiceSetupProfile",
        user.id,
      ]);

      // Optimistically update the cache
      queryClient.setQueryData(["practiceSetupProfile", user.id], (old) => {
        if (!old) return old;

        const currentSteps = old.completed_steps || [];
        const isCompleted = currentSteps.includes(stepId);

        return {
          ...old,
          completed_steps: isCompleted
            ? currentSteps.filter((id) => id !== stepId) // Remove if exists
            : [...currentSteps, stepId], // Add if doesn't exist
        };
      });

      // Return context with previous value for rollback
      return { previousProfile };
    },

    // Rollback on error
    onError: (err, stepId, context) => {
      if (context?.previousProfile) {
        queryClient.setQueryData(
          ["practiceSetupProfile", user.id],
          context.previousProfile,
        );
      }
    },

    // Always refetch after error or success
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["practiceSetupProfile", user.id],
      });
    },
  });
}

export function useUpdateProgress() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (progress) => saveProgress(user.id, progress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["progress", user.id] });
    },
  });
}

export function useSaveQuizData() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ responses, scores }) => {
      await saveQuizResponses(user.id, responses);
      await saveTrackScores(user.id, scores);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizResponses", user.id] });
      queryClient.invalidateQueries({ queryKey: ["trackScores", user.id] });
    },
  });
}

export function useQuizResultId() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["quizResultId", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_results")
        .select("id")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      
      if (error) {
        throw error;
      }
      
      return data;
    },
    enabled: !!user?.id,
    staleTime: 10 * 60 * 1000,
  });
}

// =====================================================
// CEU MUTATIONS
// =====================================================

export function useCreateCycle() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (cycleData) => createCycle(user.id, cycleData),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["certificationCycles", user.id],
      });
      queryClient.invalidateQueries({ queryKey: ["currentCycle", user.id] });
    },
  });
}

export function useCreateCEUEntry() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ cycleId, entryData }) =>
      createCEUEntry(user.id, cycleId, entryData),
    onSuccess: (data) => {
      // Invalidate CEU entries for this cycle
      queryClient.invalidateQueries({
        queryKey: ["ceuEntries", data.cycle_id],
      });
    },
  });
}

export function useUpdateCEUEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ entryId, updates }) => updateCEUEntry(entryId, updates),
    onSuccess: (data) => {
      // Invalidate CEU entries for this cycle
      queryClient.invalidateQueries({
        queryKey: ["ceuEntries", data.cycle_id],
      });
    },
  });
}

export function useDeleteCEUEntry() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ entryId, cycleId }) => deleteCEUEntry(entryId),
    onSuccess: (_, variables) => {
      // Invalidate CEU entries for this cycle
      queryClient.invalidateQueries({
        queryKey: ["ceuEntries", variables.cycleId],
      });
    },
  });
}
