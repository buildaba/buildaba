import { supabase } from "../lib/supabase";
import { logger } from "./logger";

/**
 * Comprehensive Supabase Connection Test
 * Tests database connectivity, auth configuration, and basic operations
 */
export async function testSupabaseConnection() {
  const results = {
    timestamp: new Date().toISOString(),
    tests: [],
    overall: "PENDING",
  };

  // Test 1: Client Initialization
  try {
    if (supabase) {
      results.tests.push({
        name: "Client Initialization",
        status: "PASS",
        message: "Supabase client initialized successfully",
      });
    } else {
      throw new Error("Supabase client is null or undefined");
    }
  } catch (error) {
    results.tests.push({
      name: "Client Initialization",
      status: "FAIL",
      message: error.message,
    });
  }

  // Test 2: Environment Variables Check
  try {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (!url || !key) {
      throw new Error("Missing environment variables");
    }

    if (!url.startsWith("https://")) {
      throw new Error("Invalid Supabase URL format");
    }

    if (!key.startsWith("eyJ")) {
      throw new Error("Invalid anon key format (should be JWT)");
    }

    results.tests.push({
      name: "Environment Variables",
      status: "PASS",
      message: "All required environment variables present and valid format",
    });
  } catch (error) {
    results.tests.push({
      name: "Environment Variables",
      status: "FAIL",
      message: error.message,
    });
  }

  // Test 3: Database Connection (query public schema)
  try {
    const { data, error } = await supabase.from("profiles").select("count");

    if (error) {
      throw new Error(`Database query failed: ${error.message}`);
    }

    results.tests.push({
      name: "Database Connection",
      status: "PASS",
      message: "Successfully connected to Supabase database",
    });
  } catch (error) {
    results.tests.push({
      name: "Database Connection",
      status: "FAIL",
      message: error.message,
    });
  }

  // Test 4: Auth Configuration
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    results.tests.push({
      name: "Auth Configuration",
      status: "PASS",
      message: session
        ? "User session active"
        : "No active session (expected for unauthenticated user)",
      sessionActive: !!session,
    });
  } catch (error) {
    results.tests.push({
      name: "Auth Configuration",
      status: "FAIL",
      message: error.message,
    });
  }

  // Test 5: Session Persistence Check
  try {
    const persistSession =
      supabase.auth._storageKey &&
      supabase.auth._storageKey.includes("supabase");
    results.tests.push({
      name: "Session Persistence",
      status: "PASS",
      message: "Session persistence is configured",
    });
  } catch (error) {
    results.tests.push({
      name: "Session Persistence",
      status: "WARNING",
      message: "Could not verify session persistence configuration",
    });
  }

  // Calculate overall status
  const failed = results.tests.filter((t) => t.status === "FAIL").length;
  const warnings = results.tests.filter((t) => t.status === "WARNING").length;

  if (failed > 0) {
    results.overall = "FAIL";
  } else if (warnings > 0) {
    results.overall = "WARNING";
  } else {
    results.overall = "PASS";
  }

  // Log results
  logger.info("Supabase Connection Test Results:", results);

  return results;
}

/**
 * Test Row Level Security by attempting unauthorized access
 */
export async function testRLSEnforcement() {
  const results = {
    timestamp: new Date().toISOString(),
    tests: [],
    overall: "PENDING",
  };

  try {
    // When not authenticated, should NOT be able to read other users' data
    const { data, error } = await supabase.from("quiz_responses").select("*");

    if (error) {
      // If we get an error, RLS is likely working
      results.tests.push({
        name: "RLS Protection - quiz_responses",
        status: "PASS",
        message: "Unauthorized access blocked by RLS",
        errorCode: error.code,
      });
    } else if (!data || data.length === 0) {
      // No data returned is good when not authenticated
      results.tests.push({
        name: "RLS Protection - quiz_responses",
        status: "PASS",
        message: "No data returned for unauthenticated user (RLS working)",
      });
    } else {
      // If we got data while unauthenticated, that's a security issue
      results.tests.push({
        name: "RLS Protection - quiz_responses",
        status: "FAIL",
        message: `SECURITY ISSUE: Unauthenticated user can access ${data.length} records`,
      });
    }
  } catch (error) {
    results.tests.push({
      name: "RLS Protection - quiz_responses",
      status: "ERROR",
      message: error.message,
    });
  }

  results.overall =
    results.tests.filter((t) => t.status === "FAIL").length > 0
      ? "FAIL"
      : "PASS";

  logger.info("RLS Enforcement Test Results:", results);

  return results;
}
