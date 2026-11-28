import { useEffect, useState } from "react";

interface Pops {
  id: number;
  name: string;
  email: string;
  createdAt: string;
  image: string;
}

interface UsersResponse {
  data: Pops[];
  meta: {
    total: number;
    page: number;
    totalPages: number;
  };
}

const ApiUrl = import.meta.env.VITE_API_URL;

export const useUser = () => {
  const [users, setUsers] = useState<Pops[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  const fetchUsers = async (pageNumber = 1, searchValue = search) => {
    const params = new URLSearchParams({
      limit: "6",
      page: String(pageNumber),
    });

    if (searchValue) {
      params.append("search", searchValue);
    }

    try {
      const accessToken = sessionStorage.getItem("accessToken");
      const res = await fetch(`${ApiUrl}/users?${params.toString()}`, {
        headers: accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : undefined,
      });
      const data: Partial<UsersResponse> & { message?: string } = await res.json();

      if (!res.ok) {
        throw new Error(data.message ?? `Request failed (${res.status})`);
      }

      if (!data.meta || !Array.isArray(data.data)) {
        throw new Error("Unexpected /users response: expected data and meta fields");
      }

      setTotalUsers(data.meta.total ?? 0);
      setUsers(data.data);
      setPage(data.meta.page ?? pageNumber);
      setTotalPages(data.meta.totalPages ?? 1);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      (fetchUsers(1), setPage(1));
    }, 500);
    return () => clearTimeout(timeout);
  }, [search]);

  return {
    users,
    setSearch,
    search,
    totalPages,
    totalUsers,
    page,
    setPage,
  };
};
