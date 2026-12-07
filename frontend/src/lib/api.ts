const configuredApiUrl = import.meta.env.VITE_API_URL;
const API_URL = (
  configuredApiUrl || (import.meta.env.DEV ? "https://auraofficial-fxa1.onrender.com" : "")
).replace(/\/$/, "");

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null
): Promise<T> {
  if (!API_URL) {
    throw new Error("AURA's backend URL is not configured. Please contact the project administrator.");
  }

  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error("Cannot reach the AURA server. Please try again later.");
  }

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed (${response.status}).`);
  }
  return payload as T;
}
