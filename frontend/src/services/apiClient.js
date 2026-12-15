// Low-level HTTP helper for the Express backend. Adds the JWT and turns errors into ApiError.
const API_BASE = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'resqplate_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

// status 0 = backend not reachable
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

export async function request(path, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  const token = tokenStore.get();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers, signal: controller.signal });
  } catch {
    throw new ApiError('Cannot reach the ResQPlate server. Please try again.', 0);
  } finally {
    clearTimeout(timer);
  }

  const isJson = (res.headers.get('content-type') || '').includes('application/json');
  const data = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    if (res.status === 401 && token) tokenStore.clear();
    throw new ApiError(data?.message || `Request failed (HTTP ${res.status})`, res.status);
  }
  if (!isJson) {
    // e.g. Vite/Nginx served index.html because no backend is behind /api
    throw new ApiError('Backend returned an unexpected response.', 0);
  }
  return data;
}
