import { getSessionUser } from "./session";

const API_BASE = import.meta.env.VITE_API_URL || "";

const buildHeaders = (headers = {}) => {
  const user = getSessionUser();
  return {
    ...headers,
    ...(user?.id ? { "x-user-id": user.id } : {})
  };
};

const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: buildHeaders(options.headers),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || "Request failed.");
  }

  return payload;
};

export const getResumes = async () => {
  const payload = await request("/api/resumes");
  return payload.resumes;
};

export const getResumeById = async (resumeId) => {
  const payload = await request(`/api/resumes/${resumeId}`);
  return payload.resume;
};

export const createResume = async (title) => {
  const payload = await request("/api/resumes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title }),
  });

  return payload.resume;
};

export const importResume = async ({ title, file }) => {
  const formData = new FormData();
  if (title) formData.append("title", title);
  if (file) formData.append("resume", file);

  const payload = await request("/api/resumes/import", {
    method: "POST",
    body: formData,
  });

  return payload.resume;
};

export const updateResume = async (resumeId, resume) => {
  const payload = await request(`/api/resumes/${resumeId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(resume),
  });

  return payload.resume;
};

export const deleteResume = async (resumeId) => {
  await request(`/api/resumes/${resumeId}`, {
    method: "DELETE"
  });
  return true;
};

export const getResumeAnalysis = async (resumeId) => {
  const payload = await request(`/api/resumes/${resumeId}/analysis`);
  return payload.analysis;
};

export const loginUser = async (credentials) => {
  const payload = await request("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials),
  });

  return payload.user;
};

export const registerUser = async (credentials) => {
  const payload = await request("/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials),
  });

  return payload.user;
};
