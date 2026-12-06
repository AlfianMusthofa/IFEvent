import { useEffect, useState, type ChangeEvent } from "react";
import { toast } from "react-toastify";
import DOMPurify from "dompurify";
import { API_URL } from "../../../../service/api";

interface MentorProps {
  id: number;
  name: string;
}

interface CategoryProps {
  id: number;
  name: string;
}

type LocationType = "offline" | "online";
type PriceType = "free" | "paid";

interface UseCreateEventOptions {
  scope: "admin" | "organizer";
  organizerId?: number;
  onClose: () => void;
  onCreated?: () => void;
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 2_000_000;

const authHeaders = (): HeadersInit => ({
  Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
});

const toJakartaIso = (date: string, time: string) => {
  if (!date || !time) return null;
  const value = new Date(`${date}T${time}:00+07:00`);
  return Number.isNaN(value.getTime()) ? null : value.toISOString();
};

export const useCreateEvent = ({
  scope,
  organizerId,
  onClose,
  onCreated,
}: UseCreateEventOptions) => {
  const [mentors, setMentors] = useState<MentorProps[]>([]);
  const [categories, setCategories] = useState<CategoryProps[]>([]);
  const [preview, setPreview] = useState<string | null>(null);
  const [eventName, setEventName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const [location, setLocation] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [locationType, setLocationType] = useState<LocationType>("offline");
  const [priceType, setPriceType] = useState<PriceType>("free");
  const [price, setPrice] = useState("");
  const [mentorId, setMentorId] = useState<number | null>(null);
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [capacity, setCapacity] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setMentorId(null);

    const fetchOptions = async () => {
      try {
        const mentorParams = new URLSearchParams({ limit: "50" });
        if (scope === "admin" && organizerId) {
          mentorParams.set("organizerId", String(organizerId));
        }

        const [mentorsResponse, categoriesResponse] = await Promise.all([
          fetch(`${API_URL}/mentors/${scope}?${mentorParams}`, {
            headers: authHeaders(),
          }),
          fetch(`${API_URL}/category`),
        ]);
        if (!mentorsResponse.ok || !categoriesResponse.ok) {
          throw new Error("Failed to load form options");
        }
        const [mentorsData, categoriesData] = await Promise.all([
          mentorsResponse.json(),
          categoriesResponse.json(),
        ]);
        if (active) {
          setMentors(mentorsData.data ?? []);
          setCategories(categoriesData.data ?? []);
        }
      } catch (error) {
        console.error(error);
        if (active) toast.error("Failed to load mentors or categories");
      }
    };

    void fetchOptions();
    return () => {
      active = false;
    };
  }, [scope, organizerId]);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChangeType = (type: LocationType) => {
    setLocationType(type);
    setLocation("");
    setMeetingLink("");
  };

  const handleChangeTypePaid = (type: PriceType) => {
    setPriceType(type);
    if (type === "free") setPrice("");
  };

  const handleSave = async () => {
    const plainDescription = desc
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ")
      .trim();

    if (
      !eventName.trim() ||
      !date ||
      !time ||
      !endDate ||
      !endTime ||
      !plainDescription ||
      // !image ||
      !categoryId ||
      !mentorId ||
      capacity === null ||
      capacity <= 0
    ) {
      toast.warning("All fields are required!");
      return;
    }

    if (locationType === "offline" && !location.trim()) {
      toast.warning("Location is required for offline event!");
      return;
    }

    if (locationType === "online" && !meetingLink.trim()) {
      toast.warning("Meeting link is required for online event!");
      return;
    }

    const startAt = toJakartaIso(date, time);
    const endAt = toJakartaIso(endDate, endTime);

    if (!startAt || !endAt) {
      toast.error("Invalid event date or time");
      return;
    }

    if (new Date(endAt) <= new Date(startAt)) {
      toast.warning("End date and time must be after the start date and time");
      return;
    }

    const numericPrice = Number(price.replace(/\./g, ""));

    if (
      priceType === "paid" &&
      (!price || !Number.isFinite(numericPrice) || numericPrice <= 0)
    ) {
      toast.warning("Enter a valid price greater than zero");
      return;
    }

    const formData = new FormData();

    formData.append("title", eventName.trim());
    formData.append(
      "description",
      DOMPurify.sanitize(desc, {
        ALLOWED_TAGS: ["p", "br", "strong", "em", "u", "ul", "ol", "li", "a"],
        ALLOWED_ATTR: ["href", "target", "rel"],
      }),
    );

    formData.append("startAt", startAt);
    formData.append("endAt", endAt);
    if (image) formData.append("image", image);
    formData.append("statusId", "1");
    formData.append("organizerId", "1");
    formData.append("categoryId", String(categoryId));
    formData.append("mentorId", String(mentorId));
    formData.append("capacity", String(capacity));
    formData.append("locationType", locationType);
    formData.append("priceType", priceType);

    if (locationType === "offline")
      formData.append("location", location.trim());

    if (locationType === "online")
      formData.append("meetingLink", meetingLink.trim());

    if (priceType === "paid") formData.append("price", String(numericPrice));

    const toastId = toast.loading("Creating event...");

    //  console.log(Object.fromEntries(formData));
    //  return;

    try {
      const response = await fetch(`${API_URL}/events/${scope}`, {
        method: "POST",
        headers: authHeaders(),
        body: formData,
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.message ?? "Failed to create event");
      }

      toast.update(toastId, {
        render: "Event created",
        type: "success",
        isLoading: false,
        autoClose: 1000,
      });
      onClose();
      onCreated?.();
    } catch (error: any) {
      console.error(error);
      toast.update(toastId, {
        render:
          error instanceof Error ? error.message : "Failed to create event",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.warning("Image must be JPG, PNG, or WEBP");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      toast.warning("Image max size is 2MB");
      return;
    }

    setPreview(URL.createObjectURL(file));
    setImage(file);
  };

  const formatRupiah = (value: string) => {
    const digits = value.replace(/\D/g, "");
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const handleChangePrice = (event: ChangeEvent<HTMLInputElement>) => {
    setPrice(formatRupiah(event.target.value));
  };

  return {
    mentors,
    categories,
    preview,
    eventName,
    setEventName,
    date,
    setDate,
    time,
    setTime,
    endDate,
    setEndDate,
    endTime,
    setEndTime,
    location,
    setLocation,
    meetingLink,
    setMeetingLink,
    locationType,
    setLocationType,
    handleChangeType,
    priceType,
    setPriceType,
    handleChangeTypePaid,
    price,
    setPrice,
    handleChangePrice,
    mentorId,
    setMentorId,
    desc,
    setDesc,
    image,
    categoryId,
    setCategoryId,
    capacity,
    setCapacity,
    handleImageChange,
    handleSave,
    isSubmitting,
  };
};
