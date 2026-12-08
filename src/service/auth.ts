import { API_URL } from "./api";
import { apiFetch } from "./apiFetch";

const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";

const createAuth = (storage: Storage) => {
  const getAccessToken = () => storage.getItem(ACCESS_KEY);
  const getRefreshToken = () => storage.getItem(REFRESH_KEY);

  const saveTokens = (accessToken: string, refreshToken?: string) => {
    storage.setItem(ACCESS_KEY, accessToken);
    if (refreshToken) storage.setItem(REFRESH_KEY, refreshToken);
  };

  const clearTokens = () => {
    storage.removeItem(ACCESS_KEY);
    storage.removeItem(REFRESH_KEY);
  };

  const requestNewTokens = async (): Promise<string | null> => {
    const stored = getRefreshToken();
    if (!stored) return null;

    try {
      const res = await apiFetch(`${API_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: stored }),
      });

      if (res.status === 401) {
        if (getRefreshToken() !== stored) return getAccessToken();
        clearTokens();
        return null;
      }
      if (!res.ok) return null;

      const data = await res.json();
      if (!data.accessToken || !data.refreshToken) return null;

      saveTokens(data.accessToken, data.refreshToken);
      return data.accessToken;
    } catch (error) {
      console.error("Refresh token error:", error);
      return null;
    }
  };

  let refreshing: Promise<string | null> | null = null;
  const refreshAccessToken = () => {
    if (!refreshing) {
      refreshing = requestNewTokens().finally(() => {
        refreshing = null;
      });
    }
    return refreshing;
  };

  const fetchWithAuth = async (url: string, init: RequestInit = {}) => {
    const send = (token: string | null) => {
      const headers = new Headers(init.headers);
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return apiFetch(url, { ...init, headers });
    };

    const res = await send(getAccessToken());
    if (res.status !== 401) return res;

    const newToken = await refreshAccessToken();
    if (newToken) return send(newToken);

    if (!getRefreshToken() && window.location.pathname !== "/login") {
      window.location.assign("/login");
    }
    return res;
  };

  return {
    getAccessToken,
    getRefreshToken,
    saveTokens,
    clearTokens,
    refreshAccessToken,
    fetchWithAuth,
  };
};

export const staffAuth = createAuth(sessionStorage);
export const userAuth = createAuth(localStorage);

export const fetchWithAuth = staffAuth.fetchWithAuth;
export const getAccessToken = staffAuth.getAccessToken;
