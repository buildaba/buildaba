import { authLogger } from "./authLogger";
import { logger } from "./logger";

/**
 * AUTH MONITORING DASHBOARD
 * Exposes auth logger data for consumption in production UI
 */

export const authMonitor = {
  /**
   * Get recent auth events
   */
  getRecentEvents(count = 20) {
    return authLogger.getRecentEvents(count);
  },

  /**
   * Get failed auth attempts in last N minutes
   */
  getFailedAttempts(minutes = 60) {
    return authLogger.getFailedAttempts(minutes);
  },

  /**
   * Get security events (unauthorized access, expired sessions)
   */
  getSecurityEvents(minutes = 60) {
    return authLogger.getSecurityEvents(minutes);
  },

  /**
   * Get auth statistics summary
   */
  getStatistics() {
    return authLogger.getStatistics();
  },

  /**
   * Clear all auth logs
   */
  clearLogs() {
    authLogger.clear();
  },

  /**
   * Export auth logs as JSON
   */
  exportLogs() {
    const stats = this.getStatistics();
    const recentEvents = this.getRecentEvents(100);

    return {
      timestamp: new Date().toISOString(),
      statistics: stats,
      events: recentEvents,
    };
  },

  /**
   * Get auth health status
   */
  getHealthStatus() {
    const stats = authLogger.getStatistics();
    const failedAttempts = authLogger.getFailedAttempts(60);
    const securityEvents = authLogger.getSecurityEvents(60);

    const totalAttempts = stats.authAttempts + stats.signupAttempts;
    const totalFailures = stats.authFailures + stats.signupFailures;
    const failureRate =
      totalAttempts > 0 ? (totalFailures / totalAttempts) * 100 : 0;

    let status = "healthy";
    let alerts = [];

    if (failureRate > 50) {
      status = "critical";
      alerts.push(`High failure rate: ${failureRate.toFixed(1)}%`);
    } else if (failureRate > 25) {
      status = "warning";
      alerts.push(`Elevated failure rate: ${failureRate.toFixed(1)}%`);
    }

    if (failedAttempts.length > 10) {
      status = status === "critical" ? "critical" : "warning";
      alerts.push(`${failedAttempts.length} failed attempts in last hour`);
    }

    if (securityEvents.length > 5) {
      status = "critical";
      alerts.push(`${securityEvents.length} security events in last hour`);
    }

    return {
      status, // 'healthy', 'warning', 'critical'
      failureRate: failureRate.toFixed(1),
      recentFailures: failedAttempts.length,
      securityEvents: securityEvents.length,
      alerts,
      statistics: stats,
    };
  },

  /**
   * Log auth monitor status to console
   */
  logStatus() {
    const health = this.getHealthStatus();

    logger.info("🔒 Auth Monitor Status", {
      status: health.status,
      failureRate: `${health.failureRate}%`,
      recentFailures: health.recentFailures,
      securityEvents: health.securityEvents,
      alerts: health.alerts,
    });

    return health;
  },

  /**
   * Setup periodic monitoring (call this on app init)
   */
  startMonitoring(intervalMinutes = 30) {
    if (typeof window === "undefined") return; // Skip in SSR

    logger.info(`🔒 Starting auth monitoring (every ${intervalMinutes} min)`);

    const interval = setInterval(
      () => {
        const health = this.getHealthStatus();

        if (health.status !== "healthy") {
          logger.warn("⚠️ Auth health check failed", health);
        }
      },
      intervalMinutes * 60 * 1000,
    );

    // Return cleanup function
    return () => clearInterval(interval);
  },
};
