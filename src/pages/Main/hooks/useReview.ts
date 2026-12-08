import { useEffect, useState } from "react";
import { getReviewService } from "../../../service/review.service";

export const useReviews = (limit: number) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await getReviewService({ limit });
        if (!ignore) setData(result.data);
      } catch (error) {
        if (!ignore) setError((error as Error).message);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [limit]);

  return { data, isLoading, error };
};
