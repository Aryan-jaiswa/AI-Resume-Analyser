const SESSION_KEY = "ai-resume-user";

export const getSessionUser = () => {
  const raw = window.localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const setSessionUser = (user) => {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
};

export const clearSessionUser = () => {
  window.localStorage.removeItem(SESSION_KEY);
};
