import { useAuth } from "../contexts/AuthContext";

export function useAccess() {
  const { isAuthenticated, userTier } = useAuth();

  const checkAccess = (template) => {
    if (template.accessLevel === "free") {
      return {
        canAccess: true,
        action: "download",
        message: null,
      };
    }

    if (!isAuthenticated) {
      return {
        canAccess: false,
        action: "signup",
        message: "Sign up to unlock this template",
      };
    }

    if (userTier === "free") {
      return {
        canAccess: false,
        action: "upgrade",
        message: "Upgrade to access premium templates",
      };
    }

    return {
      canAccess: true,
      action: "download",
      message: null,
    };
  };

  return { checkAccess, isAuthenticated, userTier };
}
