import { apiFetch } from "./apiFetch";
const ApiUrl = import.meta.env.VITE_API_URL;

type Props = {
  limit: number;
};

export const getReviewService = async ({ limit }: Props) => {
  const res = await apiFetch(`${ApiUrl}/reviews?limit=${limit}`);

  if (!res.ok) {
    throw new Error("Failed to fetch review");
  }

  return res.json();
};
