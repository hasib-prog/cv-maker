const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const buildHeaders = (token, isJson = true) => {
  const headers = {};

  if (isJson) {
    headers["Content-Type"] = "application/json";
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, options);
  const contentType = response.headers.get("content-type") || "";

  const data = contentType.includes("application/json") ? await response.json() : await response.blob();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

export const authApi = {
  signup: (payload) =>
    apiRequest("/auth/signup", {
      method: "POST",
      headers: buildHeaders(null),
      body: JSON.stringify(payload)
    }),
  login: (payload) =>
    apiRequest("/auth/login", {
      method: "POST",
      headers: buildHeaders(null),
      body: JSON.stringify(payload)
    }),
  me: (token) =>
    apiRequest("/auth/me", {
      headers: buildHeaders(token, false)
    })
};

export const careerApi = {
  list: () => apiRequest("/careers"),
  suggestions: (careerName) =>
    apiRequest(`/careers/${encodeURIComponent(careerName)}/suggestions`)
};

export const cvApi = {
  list: (token) =>
    apiRequest("/cvs", {
      headers: buildHeaders(token, false)
    }),
  getById: (id, token) =>
    apiRequest(`/cvs/${id}`, {
      headers: buildHeaders(token, false)
    }),
  create: (payload, token) =>
    apiRequest("/cvs", {
      method: "POST",
      headers: buildHeaders(token),
      body: JSON.stringify(payload)
    }),
  update: (id, payload, token) =>
    apiRequest(`/cvs/${id}`, {
      method: "PUT",
      headers: buildHeaders(token),
      body: JSON.stringify(payload)
    }),
  remove: (id, token) =>
    apiRequest(`/cvs/${id}`, {
      method: "DELETE",
      headers: buildHeaders(token, false)
    }),
  generateBullets: (payload, token) =>
    apiRequest("/cvs/generate-bullets", {
      method: "POST",
      headers: buildHeaders(token),
      body: JSON.stringify(payload)
    }),
  analyzeJobMatch: (payload, token) =>
    apiRequest("/cvs/analyze-job-match", {
      method: "POST",
      headers: buildHeaders(token),
      body: JSON.stringify(payload)
    }),
  downloadPdf: async (id, token) =>
    apiRequest(`/cvs/${id}/export-pdf`, {
      headers: buildHeaders(token, false)
    })
};
