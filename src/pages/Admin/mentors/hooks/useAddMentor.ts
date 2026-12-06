import { useEffect, useState, type ChangeEvent } from "react";
import DOMPurify from "dompurify";
import { toast } from "react-toastify";
import { API_URL } from "../../../../service/api";

type Options = {
  endpoint: string;
  onSuccess?: () => void;
};

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const useAddMentor = ({ endpoint, onSuccess }: Options) => {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [bio, setBio] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.warning("Image must be JPG, PNG, or WEBP");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      toast.warning("Image must be 2 MB or smaller");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const reset = () => {
    setName("");
    setPosition("");
    setBio("");
    setImage(null);
    setPreview(null);
  };

  const handleSave = async () => {
    if (isSubmitting) return;

    if (!name.trim() || !position.trim() || !bio.trim() || !image) {
      toast.warning("All fields are required!");
      return;
    }

    const sanitizedBio = DOMPurify.sanitize(bio, {
      ALLOWED_TAGS: ["p", "br", "strong", "em", "u", "ul", "ol", "li", "a"],
      ALLOWED_ATTR: ["href", "target", "rel"],
    });

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("position", position.trim());
    formData.append("bio", sanitizedBio);
    formData.append("image", image);

    console.log(
      Object.fromEntries(
        [...formData.entries()].map(([key, value]) => [
          key,
          value instanceof File
            ? { name: value.name, type: value.type, size: value.size }
            : value,
        ]),
      ),
    );

    return;

    const accessToken = sessionStorage.getItem("accessToken");
    const toastId = toast.loading("Loading...");
    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}` },
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        toast.update(toastId, {
          render: data?.message ?? "Failed to add mentor",
          type: "error",
          isLoading: false,
          autoClose: 2000,
        });
        return;
      }

      toast.update(toastId, {
        render: "Mentor Added",
        type: "success",
        isLoading: false,
        autoClose: 1000,
      });

      reset();
      onSuccess?.();
    } catch (error) {
      console.error(error);
      toast.update(toastId, {
        render: "Failed to add mentor",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    name,
    setName,
    position,
    setPosition,
    bio,
    setBio,
    preview,
    isSubmitting,
    handleImageChange,
    handleSave,
  };
};
