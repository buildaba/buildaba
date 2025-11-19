import { createContext, useContext, useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "../lib/supabase";
import { logger } from "../utils/logger";
import { authLogger } from "../utils/authLogger";
import { intentManager } from "../utils/intentManager";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [userTier, setUserTier] = useState("free");
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function initializeAuth() {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (mounted) {
          if (session?.user) {
            setUser(session.user);
            setIsAuthenticated(true);
            await fetchUserProfile(session.user.id);
          }
          setLoading(false);
        }
      } catch (error) {
        logger.error("Error initializing auth:", error);
        if (mounted) {
          setLoading(false);
        }
      }
    }

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!mounted) return;

      // Log session events
      if (event === "TOKEN_REFRESHED" && session?.user) {
        authLogger.logSessionRefresh(session.user.email, true);
      }

      if (session?.user) {
        setUser(session.user);
        setIsAuthenticated(true);
        await fetchUserProfile(session.user.id);

        // Invalidate only user-specific queries when user signs in
        queryClient.invalidateQueries({
          predicate: (query) => {
            const key = query.queryKey[0];
            return [
              "quizResponses",
              "trackScores",
              "practiceSetupProfile",
              "progress",
              "certificationCycles",
              "currentCycle",
              "ceuEntries",
            ].includes(key);
          },
        });

        // Check for Google OAuth signup from quiz (auto-save quiz data)
        if (
          event === "SIGNED_IN" &&
          localStorage.getItem("google_oauth_signup_from_quiz") === "true"
        ) {
          // Clear flag immediately to prevent multiple invocations
          localStorage.removeItem("google_oauth_signup_from_quiz");

          // Import saveQuizDataToDatabase dynamically and await completion
          import("../lib/db/quiz")
            .then(async ({ saveQuizDataToDatabase }) => {
              try {
                await saveQuizDataToDatabase(session.user.id);
                // Invalidate user-specific queries after saving quiz data
                queryClient.invalidateQueries({
                  predicate: (query) => {
                    const key = query.queryKey[0];
                    return [
                      "quizResponses",
                      "trackScores",
                      "practiceSetupProfile",
                      "progress",
                    ].includes(key);
                  },
                });
              } catch (err) {
                logger.error(
                  "Error auto-saving quiz data after Google OAuth:",
                  err,
                );
              }
            })
            .catch((err) => {
              logger.error("Error loading quiz data save module:", err);
            });
        }
      } else {
        setUser(null);
        setProfile(null);
        setUserTier("free");
        setIsAuthenticated(false);
        // Clear all queries when user signs out
        queryClient.clear();
      }
      setLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function fetchUserProfile(userId) {
    try {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      if (profileError) {
        logger.error("Error fetching profile:", profileError);
        return;
      }

      setProfile(profileData);

      const { data: membershipData, error: membershipError } = await supabase
        .from("memberships")
        .select("tier")
        .eq("user_id", userId)
        .eq("status", "active")
        .order("started_at", { ascending: false })
        .limit(1)
        .single();

      if (membershipError && membershipError.code !== "PGRST116") {
        logger.error("Error fetching membership:", membershipError);
      }

      if (membershipData) {
        setUserTier(membershipData.tier);
      } else {
        setUserTier("free");
      }
    } catch (error) {
      logger.error("Error in fetchUserProfile:", error);
    }
  }

  async function signUpWithEmail(email, password, fullName = null) {
    try {
      const options = fullName
        ? {
            data: {
              full_name: fullName,
            },
          }
        : {};

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options,
      });

      if (error) {
        authLogger.logSignupAttempt("email", email, false, error);
        throw error;
      }

      authLogger.logSignupAttempt("email", email, true);
      return { data, error: null };
    } catch (error) {
      logger.error("Error signing up:", error);
      return { data: null, error };
    }
  }

  async function signInWithEmail(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        authLogger.logAuthAttempt("email", email, false, error);
        throw error;
      }

      authLogger.logAuthAttempt("email", email, true);
      return { data, error: null };
    } catch (error) {
      logger.error("Error signing in:", error);
      return { data: null, error };
    }
  }

  async function signInWithGoogle() {
    try {
      // Check if user is signing up from quiz (has quiz session token)
      const sessionToken = sessionStorage.getItem("quizSessionToken");
      const hasQuizData = localStorage.getItem("quizAnswers");

      if (hasQuizData) {
        // Mark that this is a signup from quiz, so we can auto-save quiz data after OAuth redirect
        localStorage.setItem("google_oauth_signup_from_quiz", "true");
      }

      // Determine redirect path based on signup intent or quiz session
      const signupIntent = localStorage.getItem("signup_intent");
      let redirectPath = "/dashboard";
      let redirectUrl = `${window.location.origin}${redirectPath}`;

      if (sessionToken) {
        // If quiz session exists, redirect to a special callback page that will handle session claiming
        redirectPath = "/quiz/oauth-callback";
        redirectUrl = `${window.location.origin}${redirectPath}`;
        // Store session token in a way that survives OAuth redirect
        // Use a timestamp-based key to make it unique to this auth attempt
        const authAttemptId = Date.now().toString();
        sessionStorage.setItem(
          `oauth_quiz_session_${authAttemptId}`,
          sessionToken,
        );
        sessionStorage.setItem("oauth_auth_attempt_id", authAttemptId);
      } else if (signupIntent === "toolkit") {
        redirectPath = "/toolkit";
        redirectUrl = `${window.location.origin}${redirectPath}`;
      }

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      });

      if (error) {
        authLogger.logOAuthCallback("google", false, error);
        throw error;
      }

      authLogger.logOAuthCallback("google", true);
      return { data, error: null };
    } catch (error) {
      logger.error("Error signing in with Google:", error);
      return { data: null, error };
    }
  }

  async function signOut() {
    const userEmail = user?.email || "unknown";

    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        authLogger.logLogout(userEmail, false);
        throw error;
      }

      authLogger.logLogout(userEmail, true);

      setUser(null);
      setProfile(null);
      setUserTier("free");
      setIsAuthenticated(false);

      localStorage.removeItem("quizAnswers");
      intentManager.clearIntent();

      window.location.href = "/login";

      return { error: null };
    } catch (error) {
      logger.error("Error signing out:", error);
      return { error };
    }
  }

  async function updateProfile(updates) {
    if (!user) return { error: new Error("No user logged in") };

    try {
      const { data, error } = await supabase
        .from("profiles")
        .update(updates)
        .eq("id", user.id)
        .select()
        .single();

      if (error) throw error;

      setProfile(data);
      return { data, error: null };
    } catch (error) {
      logger.error("Error updating profile:", error);
      return { data: null, error };
    }
  }

  const handleUpgrade = async () => {
    logger.log(
      "Upgrade functionality will be implemented with Stripe integration",
    );
  };

  const handleLogout = signOut;

  const value = {
    user,
    profile,
    isAuthenticated,
    userTier,
    loading,
    authLoading: loading,
    signUpWithEmail,
    signInWithEmail,
    signInWithGoogle,
    signOut,
    updateProfile,
    fetchUserProfile,
    handleUpgrade,
    handleLogout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
