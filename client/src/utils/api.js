
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("spliteasy_token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const result = await response.json().catch(() => ({}));

  if (response.status === 401) {
    localStorage.removeItem("spliteasy_token");
    window.dispatchEvent(new Event("spliteasy:unauthorized"));
  }

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Something went wrong. Please try again.");
  }

  return result;
}
