import { API_URL } from "./api";

const API_BASE_URL = (import.meta.env.VITE_API_URL?.trim() || API_URL).replace(/\/+$/, "");

/**
 * Fetch from the configured API base URL.
 * The ngrok browser-warning bypass header is only sent to ngrok hosts.
 * When using ngrok, the backend CORS configuration must allow this header.
 */
export async function apiFetch(
  path: string | URL,
  init: RequestInit = {},
): Promise<Response> {
  const baseUrl = new URL(`${API_BASE_URL}/`, window.location.origin);
  let requestUrl: URL;

  if (path instanceof URL) {
    requestUrl = path;
  } else if (/^[a-z][a-z\d+.-]*:\/\//i.test(path)) {
    requestUrl = new URL(path);
  } else {
    const normalizedPath = path.replace(/^\/+/, "");
    const apiPath = baseUrl.pathname.replace(/\/$/, "");
    const alreadyIncludesBasePath = apiPath && `/${normalizedPath}`.startsWith(`${apiPath}/`);

    requestUrl = alreadyIncludesBasePath
      ? new URL(`/${normalizedPath}`, window.location.origin)
      : new URL(normalizedPath, baseUrl);
  }
  const headers = new Headers(init.headers);

  if (requestUrl.hostname.includes("ngrok")) {
    headers.set("ngrok-skip-browser-warning", "1");
  }

  return fetch(requestUrl, {
    ...init,
    headers,
  });
}
