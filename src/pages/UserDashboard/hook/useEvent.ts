import { useEffect, useState } from "react";
import { apiFetch } from "../../../service/apiFetch";

const ApiUrl = import.meta.env.VITE_API_URL;

export const useEventById = (eventId: number) => {
  const [event, setEvent] = useState(null);

  const getEventById = async () => {
    const res = await apiFetch(`${ApiUrl}/events/${eventId}`);
    const data = await res.json();
    setEvent(data);
  };

  useEffect(() => {
    getEventById();
  }, []);

  return { event };
};
