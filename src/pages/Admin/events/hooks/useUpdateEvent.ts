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

interface StatusProps {
  id: number;
  code: string;
  name: string;
}

type LocationType = "offline" | "online";
type PriceType = "free" | "paid";

interface UseUpdateEventOptions {
  eventId: number;
  scope: "admin" | "organizer";
  onClose: () => void;
  onUpdated?: () => void;
}

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 2_000_000;
const MAX_CERTIFICATE_SIZE = 5_000_000;

const authHeaders = (): HeadersInit => ({
  Authorization: `Bearer ${sessionStorage.getItem("accessToken")}`,
});

const readError = async (res: Response, fallback: string) => {
  const body = await res.json().catch(() => null);
  return body?.message ?? `${fallback} (${res.status})`;
};

const toJakartaIso = (date: string, time: string) => {
  if (!date || !time) return null;
  const value = new Date(`${date}T${time}:00+07:00`);
  return Number.isNaN(value.getTime()) ? null : value.toISOString();
};

const toJakartaParts = (iso: string) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    time: `${get("hour")}:${get("minute")}`,
  };
};

const formatRupiah = (value: string) => {
  const digits = value.replace(/\D/g, "");
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

export const useUpdateEvent = ({
  eventId,
  scope,
  onClose,
  onUpdated,
}: UseUpdateEventOptions) => {
  const canChangeStatus = scope === "admin";

  const [mentors, setMentors] = useState<MentorProps[]>([]);
  const [categories, setCategories] = useState<CategoryProps[]>([]);
  const [statuses, setStatuses] = useState<StatusProps[]>([]);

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
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [capacity, setCapacity] = useState<number | null>(null);
  const [statusId, setStatusId] = useState<number | null>(null);

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [newImagePreview, setNewImagePreview] = useState<string | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);

  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [newCertificatePreview, setNewCertificatePreview] = useState<
    string | null
  >(null);
  const [existingCertificate, setExistingCertificate] = useState<string | null>(
    null,
  );

  const [originalSchedule, setOriginalSchedule] = useState<{
    startDate: string;
    startTime: string;
    endDate: string;
    endTime: string;
  } | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const preview = newImagePreview ?? existingImage;
  const previewCertificate = newCertificatePreview ?? existingCertificate;

  useEffect(() => {
    let active = true;

    const load = async () => {
      setIsLoading(true);
      try {
        const eventRes = await fetch(`${API_URL}/events/${eventId}`, {
          headers: authHeaders(),
        });
        if (!eventRes.ok) {
          throw new Error(await readError(eventRes, "Failed to load event"));
        }
        const event = await eventRes.json();

        const mentorParams = new URLSearchParams({ limit: "50" });
        if (scope === "admin" && event.organizerId) {
          mentorParams.set("organizerId", String(event.organizerId));
        }

        const [mentorsRes, categoriesRes, statusRes] = await Promise.all([
          fetch(`${API_URL}/mentors/${scope}?${mentorParams}`, {
            headers: authHeaders(),
          }),
          fetch(`${API_URL}/category`),
          canChangeStatus ? fetch(`${API_URL}/status`) : Promise.resolve(null),
        ]);
        if (
          !mentorsRes.ok ||
          !categoriesRes.ok ||
          (statusRes && !statusRes.ok)
        ) {
          throw new Error("Failed to load form options");
        }
        const [mentorsData, categoriesData, statusData] = await Promise.all([
          mentorsRes.json(),
          categoriesRes.json(),
          statusRes ? statusRes.json() : Promise.resolve(null),
        ]);

        if (!active) return;

        const start = toJakartaParts(event.startAt);
        const end = toJakartaParts(event.endAt);

        setMentors(mentorsData.data ?? []);
        setCategories(categoriesData.data ?? []);
        if (statusData) {
          setStatuses(
            Array.isArray(statusData) ? statusData : (statusData.data ?? []),
          );
        }

        setEventName(event.title ?? "");
        setLocationType(event.locationType ?? "offline");
        setLocation(event.location ?? "");
        setMeetingLink(event.meetingLink ?? "");
        setCategoryId(event.categoryId ?? null);
        setMentorId(event.mentorId ?? null);
        setDesc(event.description ?? "");
        setCapacity(event.capacity ?? null);
        setPriceType(event.priceType ?? "free");
        setPrice(
          event.priceType === "paid"
            ? formatRupiah(String(Math.trunc(Number(event.price) || 0)))
            : "",
        );
        setStatusId(event.statusId ?? null);
        setExistingImage(event.image ?? null);
        setExistingCertificate(event.Certificates?.[0]?.templatePath ?? null);

        setDate(start.date);
        setTime(start.time);
        setEndDate(end.date);
        setEndTime(end.time);
        setOriginalSchedule({
          startDate: start.date,
          startTime: start.time,
          endDate: end.date,
          endTime: end.time,
        });
      } catch (error) {
        console.error(error);
        if (active) {
          toast.error(
            error instanceof Error ? error.message : "Failed to load event",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [eventId, scope, canChangeStatus]);

  // bersihkan object URL preview
  useEffect(() => {
    return () => {
      if (newImagePreview) URL.revokeObjectURL(newImagePreview);
    };
  }, [newImagePreview]);

  useEffect(() => {
    return () => {
      if (newCertificatePreview) URL.revokeObjectURL(newCertificatePreview);
    };
  }, [newCertificatePreview]);

  const handleChangeType = (type: LocationType) => {
    setLocationType(type);
    setLocation("");
    setMeetingLink("");
  };

  const handleChangeTypePaid = (type: PriceType) => {
    setPriceType(type);
    setPrice("");
  };

  const handleChangePrice = (event: ChangeEvent<HTMLInputElement>) => {
    setPrice(formatRupiah(event.target.value));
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

    setImageFile(file);
    setNewImagePreview(URL.createObjectURL(file));
  };

  const handleCertificateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_CERTIFICATE_SIZE) {
      toast.warning("Certificate template max size is 5MB");
      return;
    }

    setCertificateFile(file);
    setNewCertificatePreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    if (isSubmitting || isLoading || !originalSchedule) return;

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
    formData.append("categoryId", String(categoryId));
    formData.append("mentorId", String(mentorId));
    formData.append("capacity", String(capacity));
    formData.append("locationType", locationType);
    formData.append("priceType", priceType);
    if (priceType === "paid") formData.append("price", String(numericPrice));
    if (locationType === "offline") {
      formData.append("location", location.trim());
    } else {
      formData.append("meetingLink", meetingLink.trim());
    }

    // jadwal dikirim hanya kalau berubah (keduanya, supaya konsisten)
    const scheduleChanged =
      date !== originalSchedule.startDate ||
      time !== originalSchedule.startTime ||
      endDate !== originalSchedule.endDate ||
      endTime !== originalSchedule.endTime;
    if (scheduleChanged) {
      formData.append("startAt", startAt);
      formData.append("endAt", endAt);
    }

    if (imageFile) formData.append("image", imageFile);

    if (canChangeStatus && statusId) {
      formData.append("statusId", String(statusId));
    }

    //  console.log(Object.fromEntries(formData));
    //  return;

    const toastId = toast.loading("Updating event...");
    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/events/${scope}/${eventId}`, {
        method: "PATCH",
        headers: authHeaders(), // jangan set Content-Type untuk FormData
        body: formData,
      });
      if (!res.ok) {
        throw new Error(await readError(res, "Failed to update event"));
      }

      if (certificateFile) {
        const certForm = new FormData();
        certForm.append("template", certificateFile);

        const certRes = await fetch(
          `${API_URL}/certificate/${eventId}/update`,
          {
            method: "PUT",
            headers: authHeaders(),
            body: certForm,
          },
        );

        if (!certRes.ok) {
          toast.update(toastId, {
            render: "Event updated, but the certificate failed to update",
            type: "warning",
            isLoading: false,
            autoClose: 3000,
          });
          onUpdated?.();
          return;
        }
      }

      toast.update(toastId, {
        render: "Event updated",
        type: "success",
        isLoading: false,
        autoClose: 1000,
      });
      onClose();
      onUpdated?.();
    } catch (error) {
      console.error(error);
      toast.update(toastId, {
        render:
          error instanceof Error ? error.message : "Failed to update event",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    mentors,
    categories,
    statuses,
    canChangeStatus,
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
    handleChangeType,
    priceType,
    handleChangeTypePaid,
    price,
    handleChangePrice,
    mentorId,
    setMentorId,
    desc,
    setDesc,
    categoryId,
    setCategoryId,
    capacity,
    setCapacity,
    statusId,
    setStatusId,
    preview,
    previewCertificate,
    handleImageChange,
    handleCertificateChange,
    isLoading,
    isSubmitting,
    handleSave,
    setLocationType,
    setPriceType,
    setPrice,
  };
};
