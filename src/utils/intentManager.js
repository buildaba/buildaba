// Intent manager for post-signup redirects
export const intentManager = {
  setIntent: (intent) => {
    localStorage.setItem("signup_intent", intent);
  },
  getIntent: () => {
    return localStorage.getItem("signup_intent");
  },
  clearIntent: () => {
    localStorage.removeItem("signup_intent");
  },
};
