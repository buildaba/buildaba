import { logger } from "./logger";

/**
 * AUTHENTICATION EVENT LOGGER
 * Comprehensive logging for all authentication events
 * Helps with debugging, security monitoring, and compliance
 */

class AuthLogger {
  constructor() {
    this.events = [];
    this.maxEvents = 100; // Keep last 100 events in memory
  }

  /**
   * Log authentication attempt
   */
  logAuthAttempt(method, email, success, error = null) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "AUTH_ATTEMPT",
      method, // 'email', 'google', 'magic_link'
      email,
      success,
      error: error ? error.message : null,
      errorCode: error ? error.code : null,
    };

    this.addEvent(event);

    if (success) {
      logger.info(`✓ Auth success: ${method}`, { email });
    } else {
      logger.warn(`✗ Auth failed: ${method}`, { email, error: error?.message });
    }
  }

  /**
   * Log signup attempt
   */
  logSignupAttempt(method, email, success, error = null) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "SIGNUP_ATTEMPT",
      method,
      email,
      success,
      error: error ? error.message : null,
      errorCode: error ? error.code : null,
    };

    this.addEvent(event);

    if (success) {
      logger.info(`✓ Signup success: ${method}`, { email });
    } else {
      logger.warn(`✗ Signup failed: ${method}`, {
        email,
        error: error?.message,
      });
    }
  }

  /**
   * Log logout event
   */
  logLogout(email, success) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "LOGOUT",
      email,
      success,
    };

    this.addEvent(event);
    logger.info(`✓ User logged out`, { email });
  }

  /**
   * Log session refresh
   */
  logSessionRefresh(email, success, error = null) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "SESSION_REFRESH",
      email,
      success,
      error: error ? error.message : null,
    };

    this.addEvent(event);

    if (!success) {
      logger.warn(`✗ Session refresh failed`, { email, error: error?.message });
    }
  }

  /**
   * Log session expired
   */
  logSessionExpired(email) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "SESSION_EXPIRED",
      email,
    };

    this.addEvent(event);
    logger.warn(`⏱ Session expired`, { email });
  }

  /**
   * Log unauthorized access attempt
   */
  logUnauthorizedAccess(resource, userId = null) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "UNAUTHORIZED_ACCESS",
      resource,
      userId,
    };

    this.addEvent(event);
    logger.warn(`🚫 Unauthorized access attempt`, { resource, userId });
  }

  /**
   * Log database error
   */
  logDatabaseError(operation, table, error) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "DATABASE_ERROR",
      operation,
      table,
      error: error.message,
      errorCode: error.code,
    };

    this.addEvent(event);
    logger.error(`❌ Database error: ${operation} on ${table}`, {
      error: error.message,
      code: error.code,
    });
  }

  /**
   * Log OAuth callback
   */
  logOAuthCallback(provider, success, error = null) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "OAUTH_CALLBACK",
      provider,
      success,
      error: error ? error.message : null,
    };

    this.addEvent(event);

    if (success) {
      logger.info(`✓ OAuth callback success: ${provider}`);
    } else {
      logger.error(`✗ OAuth callback failed: ${provider}`, {
        error: error?.message,
      });
    }
  }

  /**
   * Log profile creation
   */
  logProfileCreation(userId, success, error = null) {
    const event = {
      timestamp: new Date().toISOString(),
      type: "PROFILE_CREATION",
      userId,
      success,
      error: error ? error.message : null,
    };

    this.addEvent(event);

    if (success) {
      logger.info(`✓ Profile created`, { userId });
    } else {
      logger.error(`✗ Profile creation failed`, {
        userId,
        error: error?.message,
      });
    }
  }

  /**
   * Add event to memory (circular buffer)
   */
  addEvent(event) {
    this.events.push(event);
    if (this.events.length > this.maxEvents) {
      this.events.shift(); // Remove oldest event
    }
  }

  /**
   * Get recent events
   */
  getRecentEvents(count = 20) {
    return this.events.slice(-count);
  }

  /**
   * Get failed auth attempts
   */
  getFailedAttempts(minutes = 60) {
    const cutoff = Date.now() - minutes * 60 * 1000;
    return this.events.filter(
      (e) =>
        (e.type === "AUTH_ATTEMPT" || e.type === "SIGNUP_ATTEMPT") &&
        !e.success &&
        new Date(e.timestamp) > cutoff,
    );
  }

  /**
   * Get security events
   */
  getSecurityEvents(minutes = 60) {
    const cutoff = Date.now() - minutes * 60 * 1000;
    return this.events.filter(
      (e) =>
        (e.type === "UNAUTHORIZED_ACCESS" || e.type === "SESSION_EXPIRED") &&
        new Date(e.timestamp) > cutoff,
    );
  }

  /**
   * Generate auth statistics
   */
  getStatistics() {
    const stats = {
      totalEvents: this.events.length,
      authAttempts: 0,
      authSuccesses: 0,
      authFailures: 0,
      signupAttempts: 0,
      signupSuccesses: 0,
      signupFailures: 0,
      logouts: 0,
      sessionRefreshes: 0,
      unauthorizedAccess: 0,
      databaseErrors: 0,
    };

    this.events.forEach((e) => {
      switch (e.type) {
        case "AUTH_ATTEMPT":
          stats.authAttempts++;
          if (e.success) stats.authSuccesses++;
          else stats.authFailures++;
          break;
        case "SIGNUP_ATTEMPT":
          stats.signupAttempts++;
          if (e.success) stats.signupSuccesses++;
          else stats.signupFailures++;
          break;
        case "LOGOUT":
          stats.logouts++;
          break;
        case "SESSION_REFRESH":
          stats.sessionRefreshes++;
          break;
        case "UNAUTHORIZED_ACCESS":
          stats.unauthorizedAccess++;
          break;
        case "DATABASE_ERROR":
          stats.databaseErrors++;
          break;
      }
    });

    return stats;
  }

  /**
   * Clear all events
   */
  clear() {
    this.events = [];
    logger.info("Auth event log cleared");
  }
}

// Export singleton instance
export const authLogger = new AuthLogger();
