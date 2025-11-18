import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { intentManager } from "../contexts/AuthContext";

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    let timeout;
    let subscription;

    // Shared post-auth routing logic
    async function handlePostAuthRouting(session) {
      if (!mounted) return;

      console.log(
        "[AuthCallback] ✓ Authentication successful for:",
        session.user.email,
      );

      // Clean up
      clearTimeout(timeout);
      if (subscription) subscription.unsubscribe();

      // FIX #3: Move quiz data mutation to non-blocking microtask
      // Don't block auth flow on quiz data update
      queueMicrotask(() => {
        const quizDataJson = localStorage.getItem("quizAnswers");
        if (quizDataJson) {
          try {
            const quizData = JSON.parse(quizDataJson);
            if (!quizData.userId || quizData.userId === null) {
              console.log(
                "[AuthCallback] Associating quiz data with newly authenticated user",
              );
              quizData.userId = session.user.id;
              localStorage.setItem("quizAnswers", JSON.stringify(quizData));
            }
          } catch (e) {
            console.error("[AuthCallback] Error updating quiz data userId:", e);
          }
        }
      });

      // Check for signup intent (e.g., quiz results)
      const intent = intentManager.getIntent();
      console.log("[AuthCallback] Intent found:", intent);

      if (intent === "quiz_results") {
        // User just completed quiz, show loading animation then dashboard
        intentManager.clearIntent();
        console.log("[AuthCallback] Redirecting to quiz loading");
        navigate("/quiz/loading", { replace: true });
        return;
      }

      console.log(
        "[AuthCallback] 🚀 CHECKPOINT 1: Intent check passed, starting profile fetch logic",
      );

      // FIX #1: Replace hardcoded sleep with intelligent retry loop
      // Retry profile fetch up to 5 times with exponential backoff
      let profile = null;
      let profileError = null;

      console.log(
        "[AuthCallback] 🔄 CHECKPOINT 2: Starting profile retry loop for user:",
        session.user.id,
      );

      console.log(
        "[AuthCallback] 🔐 CHECKPOINT 3: About to call supabase.auth.getSession()...",
      );

      // CRITICAL: Verify session is set in Supabase client before querying
      const currentSession = await supabase.auth.getSession();

      console.log(
        "[AuthCallback] ✅ CHECKPOINT 4: getSession() completed successfully",
      );
      console.log("[AuthCallback] 📍 Current session state:", {
        hasSession: !!currentSession.data.session,
        sessionUserId: currentSession.data.session?.user?.id,
        matchesProvidedUser:
          currentSession.data.session?.user?.id === session.user.id,
      });

      for (let attempt = 0; attempt < 5; attempt++) {
        console.log(
          `[AuthCallback] 🔍 Attempt ${attempt + 1}/5: Fetching profile from database...`,
        );

        // Add 5-second timeout to prevent infinite hanging
        const queryPromise = supabase
          .from("profiles")
          .select("bcba_cert_number, employment_status")
          .eq("id", session.user.id)
          .maybeSingle();

        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error("Query timeout after 5 seconds")),
            5000,
          ),
        );

        let data, error;
        try {
          const result = await Promise.race([queryPromise, timeoutPromise]);
          data = result.data;
          error = result.error;
        } catch (timeoutError) {
          console.error(
            `[AuthCallback] ⏱️ Attempt ${attempt + 1}/5 - Query TIMEOUT:`,
            timeoutError.message,
          );
          error = { code: "TIMEOUT", message: timeoutError.message };
        }

        console.log(
          `[AuthCallback] 📦 Attempt ${attempt + 1}/5 - Supabase response:`,
          {
            data: data,
            error: error,
            errorCode: error?.code,
            errorMessage: error?.message,
          },
        );

        profileError = error;
        profile = data;

        if (profile) {
          console.log(
            `[AuthCallback] ✅ Attempt ${attempt + 1}/5 - Profile FOUND! Breaking loop.`,
            profile,
          );
          break;
        }

        if (error && error.code !== "PGRST116" && error.code !== "TIMEOUT") {
          console.log(
            `[AuthCallback] ❌ Attempt ${attempt + 1}/5 - Real error occurred (code: ${error.code}). Breaking loop.`,
          );
          break;
        }

        if (error?.code === "TIMEOUT") {
          console.log(
            `[AuthCallback] ⏱️ Attempt ${attempt + 1}/5 - Query timed out. RLS policy might be blocking access.`,
          );
        } else {
          console.log(
            `[AuthCallback] ⚠️  Attempt ${attempt + 1}/5 - Profile NOT found (error code: ${error?.code || "none"})`,
          );
        }

        // Wait with exponential backoff: 100ms, 200ms, 400ms, 800ms, 1000ms
        if (attempt < 4) {
          const delay = Math.min(100 * Math.pow(2, attempt), 1000);
          console.log(
            `[AuthCallback] ⏳ Attempt ${attempt + 1}/5 - Waiting ${delay}ms before retry...`,
          );
          await new Promise((resolve) => setTimeout(resolve, delay));
        } else {
          console.log(
            `[AuthCallback] 🛑 Attempt ${attempt + 1}/5 - Final attempt completed. Exiting loop.`,
          );
        }
      }

      console.log(
        "[AuthCallback] 🏁 Profile retry loop COMPLETED. Final state:",
        {
          profileFound: !!profile,
          profileData: profile,
          finalError: profileError,
          finalErrorCode: profileError?.code,
        },
      );

      // FIX #2: Add explicit error handling for profile query failures
      if (profileError && profileError.code !== "PGRST116") {
        // Real network/database error occurred (not just "profile not found")
        console.error(
          "[AuthCallback] Profile fetch failed with error:",
          profileError,
        );

        if (profileError.code === "TIMEOUT") {
          console.error(
            "[AuthCallback] Query timeout detected - likely RLS policy blocking access",
          );
          console.error(
            "[AuthCallback] Sending to onboarding to create profile",
          );
          navigate("/profile/onboarding", { replace: true });
        } else {
          console.error(
            "[AuthCallback] Defaulting to dashboard to prevent onboarding loop",
          );
          navigate("/dashboard", { replace: true });
        }
        return;
      }

      console.log("[AuthCallback] Profile check:", {
        found: !!profile,
        hasBCBA: !!profile?.bcba_cert_number,
        error: profileError?.message,
      });

      if (!profile || !profile.bcba_cert_number) {
        console.log("[AuthCallback] Redirecting to onboarding");
        navigate("/profile/onboarding", { replace: true });
      } else {
        console.log("[AuthCallback] Redirecting to dashboard");
        navigate("/dashboard", { replace: true });
      }
    }

    const handleCallback = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const hashParams = new URLSearchParams(
          window.location.hash.substring(1),
        );

        console.log("[AuthCallback] Page loaded, URL:", window.location.href);
        console.log("[AuthCallback] OAuth Flow Type:");
        if (urlParams.has("code")) {
          console.log("✅ PKCE Flow (code in query params) - SECURE");
        } else if (hashParams.has("access_token")) {
          console.log("⚠️  Implicit Flow (tokens in hash) - DEPRECATED");
        }

        // Set a timeout to prevent infinite waiting
        timeout = setTimeout(() => {
          if (mounted) {
            console.error(
              "[AuthCallback] ✗ Timeout: No auth event after 15 seconds",
            );
            console.error("[AuthCallback] Possible issues:");
            console.error("  1. Redirect URL not whitelisted in Supabase");
            console.error("  2. Supabase credentials incorrect");
            console.error("  3. Network/CORS issue preventing token exchange");
            navigate("/", { replace: true });
          }
        }, 15000);

        // Listen for auth state change
        // For PKCE: detectSessionInUrl auto-exchanges code and fires INITIAL_SESSION
        // For implicit: we manually call setSession which fires SIGNED_IN
        const { data } = supabase.auth.onAuthStateChange(
          async (event, session) => {
            if (!mounted) return;

            console.log(
              "[AuthCallback] Auth event:",
              event,
              session?.user?.email || "no session",
            );

            // Handle both PKCE (INITIAL_SESSION) and implicit flow (SIGNED_IN)
            if (
              (event === "INITIAL_SESSION" || event === "SIGNED_IN") &&
              session
            ) {
              await handlePostAuthRouting(session);
            }
          },
        );

        subscription = data.subscription;

        // Handle implicit flow: Manually set session if tokens are in URL hash
        // (PKCE flow auto-exchanges via detectSessionInUrl, so skip this)
        const access_token = hashParams.get("access_token");
        const refresh_token = hashParams.get("refresh_token");

        if (access_token && refresh_token) {
          console.log(
            "[AuthCallback] Implicit flow detected, manually setting session...",
          );
          const { error: sessionError } = await supabase.auth.setSession({
            access_token,
            refresh_token,
          });

          if (sessionError) {
            console.error(
              "[AuthCallback] Error setting session:",
              sessionError.message,
            );
            throw sessionError;
          }

          // Clean up URL hash
          window.history.replaceState(
            {},
            document.title,
            window.location.pathname,
          );
          console.log(
            "[AuthCallback] Session set, waiting for SIGNED_IN event...",
          );
        }
      } catch (error) {
        console.error("[AuthCallback] Unexpected error:", error);
        if (mounted) {
          clearTimeout(timeout);
          navigate("/", { replace: true });
        }
      }
    };

    handleCallback();

    return () => {
      mounted = false;
      clearTimeout(timeout);
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mb-4"></div>
        <p className="text-gray-600">Completing sign in...</p>
      </div>
    </div>
  );
}
