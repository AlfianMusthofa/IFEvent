import { API_URL } from "./api";

const API_BASE_URL = (import.meta.env.VITE_API_URL?.trim() || API_URL).replace(
  /\/+$/,
  "",
);

/**
 * Fetch from the configured API base URL.
 * The ngrok browser-warning bypass header is only sent to ngrok hosts.
 * When using ngrok, the backend CORS configuration must allow this header.
 */
export async function apiFetch(
  path: string | URL,
  init: RequestInit = {},
): Promise<Response> {
  const baseUrl = new URL(`${API_BASE_URL}/`);
  const requestUrl = path instanceof URL ? path : new URL(path, baseUrl);
  const headers = new Headers(init.headers);

  if (requestUrl.hostname.includes("ngrok")) {
    headers.set("ngrok-skip-browser-warning", "1");
  }

  return fetch(requestUrl, {
    ...init,
    headers,
  });
}
