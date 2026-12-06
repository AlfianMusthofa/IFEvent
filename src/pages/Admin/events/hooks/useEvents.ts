import { useCallback, useEffect, useState } from "react";
import { API_URL } from "../../../../service/api";

const authHeaders = (): HeadersInit => {
  const token = sessionStorage.getItem("accessToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const readError = async (res: Response, fallback: string) => {
  const body = await res.json().catch(() => null);
  return body?.message ?? `${fallback} (${res.status})`;
};

type EventListMeta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

type UseStatusCountParams = {
  endpoint: string;
  status: string;
};

export const useStatusCount = ({ endpoint, status }: UseStatusCountParams) => {
  const [total, setTotal] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const params = new URLSearchParams({ limit: "1", page: "1" });
        if (status) params.set("status", status);

        const res = await fetch(`${API_URL}${endpoint}?${params}`, {
          headers: authHeaders(),
          signal: controller.signal,
        });
        if (!res.ok)
          throw new Error(await readError(res, "Failed to load count"));

        const body = await res.json();
        setTotal(body.meta?.total ?? 0);
      } catch (error) {
        if ((error as Error).name === "AbortError") return;
        console.error(error);
      }
    };

    void load();
    return () => controller.abort();
  }, [endpoint, status, reloadKey]);

  return { total, refetch: () => setReloadKey((k) => k + 1) };
};

type UseEventsParams = {
  endpoint: string;
  status?: string;
  category?: string;
  search?: string;
  limit?: number;
  page?: number;
};

export const useEvents = <T = any>({
  endpoint,
  status = "",
  category = "",
  search = "",
  limit = 4,
}: UseEventsParams) => {
  const [events, setEvents] = useState<T[]>([]);
  const [meta, setMeta] = useState<EventListMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [debouncedSearch, setDebouncedSearch] = useState(search.trim());
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedSearch(search.trim()), 500);
    return () => clearTimeout(timeout);
  }, [search]);

  const filterKey = [endpoint, status, category, debouncedSearch, limit].join(
    "|",
  );
  const [pageState, setPageState] = useState({ key: filterKey, page: 1 });
  const currentPage = pageState.key === filterKey ? pageState.page : 1;

  const setCurrentPage = useCallback(
    (next: number | ((prev: number) => number)) => {
      setPageState((prev) => {
        const prevPage = prev.key === filterKey ? prev.page : 1;
        const value = typeof next === "function" ? next(prevPage) : next;
        return { key: filterKey, page: Math.max(1, value) };
      });
    },
    [filterKey],
  );

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          limit: String(limit),
          page: String(currentPage),
        });
        if (status) params.set("status", status);
        if (category) params.set("category", category);
        if (debouncedSearch) params.set("search", debouncedSearch);

        const res = await fetch(`${API_URL}${endpoint}?${params}`, {
          headers: authHeaders(),
          signal: controller.signal,
        });
        if (!res.ok)
          throw new Error(await readError(res, "Failed to load events"));

        const body = await res.json();
        const rows: T[] = body.data ?? [];
        setEvents(rows);
        setMeta(body.meta ?? null);

        const lastPage = body.meta?.totalPages ?? 1;
        if (rows.length === 0 && currentPage > lastPage) {
          setPageState({ key: filterKey, page: Math.max(1, lastPage) });
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError((err as Error).message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void load();
    return () => controller.abort();
  }, [
    endpoint,
    status,
    category,
    debouncedSearch,
    limit,
    currentPage,
    filterKey,
    reloadKey,
  ]);

  return {
    events,
    currentPage,
    totalPages: meta?.totalPages ?? 1,
    totalEvents: meta?.total ?? 0,
    loading,
    error,
    setCurrentPage,
    refetch: () => setReloadKey((k) => k + 1),
  };
};
