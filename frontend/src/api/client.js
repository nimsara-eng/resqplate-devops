// Small fetch wrapper for the ResQPlate backend.
// In Docker, Nginx forwards /api to the backend container.
// In local dev (npm run dev), Vite proxies /api to http://localhost:5000.
const API_BASE = import.meta.env.VITE_API_URL || "/api";

export async function apiRequest(path, { method = "GET", body, token } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new Error("Cannot reach the server. Please check your connection and try again.");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const authApi = {
  login: (credentials) => apiRequest("/auth/login", { method: "POST", body: credentials }),
  register: (details) => apiRequest("/auth/register", { method: "POST", body: details }),
  me: (token) => apiRequest("/auth/me", { token })
};

export const donationsApi = {
  list: () => apiRequest("/donations"),
  create: (donation, token) => apiRequest("/donations", { method: "POST", body: donation, token }),
  reserve: (id, token) => apiRequest(`/donations/${id}/reserve`, { method: "POST", token })
};
