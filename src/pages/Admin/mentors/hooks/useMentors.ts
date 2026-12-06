import { useEffect, useState } from "react";
import { API_URL } from "../../../../service/api";

export type MentorMeta = {
  id: number;
  image: string;
  createdAt: string;
  name: string;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

type Options = {
  endpoint: string;
  limit?: number;
};

export const useMentors = <T>({ endpoint, limit = 5 }: Options) => {
  const [mentors, setMentors] = useState<T[]>([]);
  const [meta, setMeta] = useState<MentorMeta | null>(null);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchMentors = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          limit: String(limit),
          page: String(page),
        });
        const accessToken = sessionStorage.getItem("accessToken");

        const res = await fetch(`${API_URL}${endpoint}?${params}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
          signal: controller.signal,
        });

        if (!res.ok) throw new Error("Failed to load mentors");

        const body = await res.json();
        setMentors(body.data);
        setMeta(body.meta);

        if (body.data.length === 0 && page > 1) {
          setPage(Math.max(1, body.meta.totalPages));
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setError((err as Error).message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchMentors();
    return () => controller.abort();
  }, [endpoint, limit, page, reloadKey]);

  const totalPages = meta?.totalPages ?? 1;

  return {
    mentors,
    meta,
    page,
    totalPages,
    isLoading,
    error,
    handlePrev: () => setPage((p) => Math.max(1, p - 1)),
    handleNext: () => setPage((p) => Math.min(totalPages, p + 1)),
    refetch: () => setReloadKey((k) => k + 1),
  };
};
