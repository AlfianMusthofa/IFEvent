import { useEffect, useState } from "react";
import { API_URL } from "../../../../service/api";
import { Bounce, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../../../../service/apiFetch";

interface EventProps {
  id: number;
  title: string;
  location: string;
  description: string;
  image: string;
  bio: string;
  position: string;
  mentor: string;
  mentorImage: string;
  startAt: string;
  locationType: string;
  priceType: string;
  price: number;
  Organizer: {
    slug: string;
    name: string;
    image: string;
  } | null;
  registered_count: number;
  capacity: number;
  Mentor: { name: string; image: string; position: string; bio: string };
  Category: { name: string };
}

export const useEventDetail = (slug: string) => {
  const [event, setEvent] = useState<EventProps>();
  const [joined, setJoined] = useState(false);
  const [joining, setJoining] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!slug) return;
    const accessToken = localStorage.getItem("accessToken");
    const fetchEvent = async () => {
      const res = await apiFetch(`/events/slug/${encodeURIComponent(slug)}`);
      const data = (await res.json()) as EventProps;
      setEvent(data);

      if (accessToken) {
        const historyRes = await apiFetch(`${API_URL}/users/me/history`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (historyRes.ok) {
          const history = (await historyRes.json()) as {
            data?: Array<{ id: number }>;
          };
          const alreadyJoined =
            history.data?.some((item) => item.id === data.id) ?? false;

          setJoined(alreadyJoined);
        }
      }
    };

    fetchEvent();
  }, [slug]);

  const handleJoin = async () => {
    if (!event || joining) return;

    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      navigate("/login");
      return;
    }

    setJoining(true);
    try {
      if (event.priceType === "paid") {
        const response = await apiFetch(`${API_URL}/payments`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ eventId: event.id }),
        });
        const result = await response.json();

        if (response.status === 401) {
          navigate("/login");
          return;
        }
        if (!response.ok) {
          throw new Error(result.message || "Could not start payment");
        }

        const paymentUrl = result.data?.paymentUrl;
        if (typeof paymentUrl !== "string" || !paymentUrl) {
          throw new Error("Payment link was not returned by the server");
        }

        window.location.assign(paymentUrl);
        return;
      }

      const response = await apiFetch(`${API_URL}/events/${event.id}/join`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const result = await response.json();

      if (response.status === 401) {
        navigate("/login");
        return;
      }
      if (!response.ok) {
        throw new Error(result.message || "Could not register for this event");
      }

      setJoined(true);

      toast.success("Registered Success", {
        position: "top-right",
        autoClose: 2000,
        transition: Bounce,
      });
    } catch (err) {
      toast.warning(
        err instanceof Error ? err.message : "Could not continue registration",
        {
          position: "top-right",
          autoClose: 2000,
          transition: Bounce,
        },
      );
    } finally {
      setJoining(false);
    }
  };

  return {
    handleJoin,
    joined,
    joining,
    event,
  };
};
