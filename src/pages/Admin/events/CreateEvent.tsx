import {
  CirclePlus,
  Clock5,
  FileImage,
  Info,
  MapPin,
  Video,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { API_URL } from "../../../service/api";
import DOMPurify from "dompurify";
import { toast } from "react-toastify";

interface MentorProps {
  id: number;
  name: string;
}

interface CategoryProps {
  id: number;
  name: string;
}

const CreateEvent = ({ onClose }: any) => {
  const [mentors, setMentors] = useState<MentorProps[]>([]);
  const [preview, setPreview] = useState<string | null>(null);
  const [eventName, setEventName] = useState("");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");

  const [location, setLocation] = useState("");
  const [meetingLink, setMeetingLink] = useState("");
  const [locationType, setLocationType] = useState<"offline" | "online">(
    "offline",
  );

  const [priceType, setPriceType] = useState<"free" | "paid">("free");
  const [price, setPrice] = useState("");

  const [mentorId, setMentorId] = useState<number | null>(null);
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [categories, setCategories] = useState<CategoryProps[]>([]);
  const [categoryId, setCategoryId] = useState<number | null>(null);
  const [capacity, setCapacity] = useState<number | null>(null);

  const handleChangeType = (type: "offline" | "online") => {
    setLocationType(type);
    setLocation("");
    setMeetingLink("");
  };

  const handleChangeTypePaid = (type: "free" | "paid") => {
    setPriceType(type);
    setPrice("");
  };

  const handleSave = async () => {
    // 1️⃣ VALIDASI DULU
    const isDescEmpty = !desc || desc === "<p><br></p>" || desc === "<p></p>";

    if (
      !eventName ||
      !date ||
      !time ||
      isDescEmpty ||
      !(image instanceof File) ||
      !categoryId ||
      !mentorId ||
      !capacity
    ) {
      toast.warning("All fields are required!");
      return;
    }

    if (locationType === "offline" && !location) {
      toast.warning("Location is required for offline event!");
      return;
    }

    // validasi khusus ONLINE
    if (locationType === "online" && !meetingLink) {
      toast.warning("Meeting link is required for online event!");
      return;
    }

    // 2️⃣ AMAN: DATE CONVERSION
    const startAtLocalDateTime = new Date(`${date}T${time}:00+07:00`);
    if (isNaN(startAtLocalDateTime.getTime())) {
      toast.error("Invalid StartAt");
      return;
    }

    const endAtLocalDateTime = new Date(`${endDate}T${endTime}:00+07:00`);
    if (isNaN(endAtLocalDateTime.getTime())) {
      toast.error("Invalid EndAt");
      return;
    }

    const isoUTCStartAt = startAtLocalDateTime.toISOString();
    const isoUTCEndAt = endAtLocalDateTime.toISOString();

    // 3️⃣ SANITIZE
    const sanitizeDesc = DOMPurify.sanitize(desc, {
      ALLOWED_TAGS: ["p", "br", "strong", "em", "u", "ul", "ol", "li", "a"],
      ALLOWED_ATTR: ["href", "target", "rel"],
    });

    const statusId = 1;

    // 4️⃣ FORM DATA
    const formData = new FormData();
    formData.append("title", eventName);
    formData.append("description", sanitizeDesc);
    formData.append("startAt", isoUTCStartAt);
    formData.append("endAt", isoUTCEndAt);
    formData.append("image", image);
    formData.append("statusId", String(statusId));
    formData.append("categoryId", String(categoryId));
    formData.append("mentorId", String(mentorId));
    formData.append("capacity", String(capacity));
    formData.append("locationType", locationType);
    formData.append("priceType", priceType);

    const toastId = toast.loading("Creating event...");

    if (locationType === "offline") {
      formData.append("location", location);
    }

    if (locationType === "online") {
      formData.append("meetingLink", meetingLink);
    }

    const numericPrice = Number(price.replace(/\./g, ""));

    if (priceType === "paid") {
      formData.append("price", String(numericPrice));
    }

    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    try {
      const res = await fetch(`${API_URL}/events`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        throw new Error("Failed to create event");
      }
      toast.update(toastId, {
        render: "Event Created",
        type: "success",
        isLoading: false,
        autoClose: 1000,
      });
      setTimeout(() => {
        onClose();
        window.location.reload();
      }, 1200);
    } catch (error) {
      console.error(error);
      toast.update(toastId, {
        render: "Failed to create event",
        type: "error",
        isLoading: false,
        autoClose: 2000,
      });
    }
  };

  useEffect(() => {
    const fetchMentors = async () => {
      const res = await fetch(`${API_URL}/mentors`);
      const data = await res.json();
      setMentors(data.data);
    };

    const fetchCategory = async () => {
      const response = await fetch(`${API_URL}/category`);
      const data = await response.json();
      setCategories(data.data);
    };

    fetchMentors();
    fetchCategory();
  }, []);

  const handleImageChange = (e: any) => {
    const file = e.target.files[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setPreview(previewUrl);
    setImage(file);
  };

  const formatRupiah = (value: any) => {
    const numberString = value.replace(/[^,\d]/g, "");
    const split = numberString.split(",");
    const sisa = split[0].length % 3;
    let rupiah = split[0].substr(0, sisa);
    const ribuan = split[0].substr(sisa).match(/\d{3}/g);

    if (ribuan) {
      const separator = sisa ? "." : "";
      rupiah += separator + ribuan.join(".");
    }

    return rupiah;
  };

  const handleChangePrice = (e: any) => {
    const value = e.target.value;
    setPrice(formatRupiah(value));
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm sm:p-5">
        {/* Overlay */}
        <button aria-label="Close create event form" onClick={onClose} className="absolute inset-0 cursor-default" />
        <div className="relative flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl">
          <div className="flex flex-shrink-0 items-center justify-between border-b border-black/10 bg-yellow-light px-5 py-4 sm:px-7 sm:py-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/50">Event management</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">Create a new event</h2>
              <p className="mt-1 text-xs text-black/55 sm:text-sm">Add the details and publish your event.</p>
            </div>
            <button onClick={onClose} aria-label="Close" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white/70 transition hover:bg-black hover:text-white">
              <X size={19} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto bg-[#fafaf8] p-4 sm:p-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-yellow-primer/35 p-2">
                <Info width={20} className="text-black" />
              </div>
              <h2 className="font-semibold tracking-wide">General information</h2>
            </div>
            {/* Event Name */}
            <div>
              <p className="text-[13px]">Event Name</p>
              <input
                type="text"
                className="bg-[#f3f4f5] text-[14px] border border-gray-200 w-full p-2 mt-1 rounded-[6px] outline-none"
                placeholder="e.g. Masterclass: Advanced UI Architecture"
                onChange={(e) => setEventName(e.target.value)}
              />
            </div>

            {/* CATEGORY */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex-1">
                <p className="text-[13px]">Category</p>
                <select
                  className="bg-[#f3f4f5] outline-none mt-1 w-full p-2 text-[14px] border border-gray-200 rounded-[6px]"
                  value={String(categoryId)}
                  onChange={(e) => setCategoryId(Number(e.target.value))}
                >
                  <option value="">Choose Category</option>
                  {categories.map((categori) => (
                    <option value={categori.id} key={categori.id}>
                      {categori.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex-1">
                <p className="text-[13px]">Mentor / Guest</p>
                <select
                  className="bg-[#f3f4f5] outline-none mt-1 w-full p-2 text-[14px] border border-gray-200 rounded-[6px]"
                  value={String(mentorId)}
                  onChange={(e) => setMentorId(Number(e.target.value))}
                >
                  <option value="">Choose mentor</option>
                  {mentors.map((mentor) => (
                    <option value={mentor.id} key={mentor.id}>
                      {mentor.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div className="mt-3">
              <p className="text-[13px]">Description</p>
              <ReactQuill
                theme="snow"
                className="bg-[#f3f4f5] mt-1 [&_.ql-editor]:h-[120px] [&_.ql-editor]:overflow-y-auto"
                onChange={(e) => {
                  setDesc(e);
                }}
              />
            </div>

            <div className="border h-[1px] my-8"></div>

            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-yellow-primer/35 p-2">
                <Clock5 width={20} className="text-black" />
              </div>
              <h2 className="font-semibold tracking-wide">Time &amp; location</h2>
            </div>

            {/* DateTime StartAt */}
            <div className="mt-3 flex items-center gap-2 w-full">
              <div className="flex-1">
                <p className="text-[13px]">Start Date</p>
                <input
                  type="date"
                  className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 p-2 mt-1 rounded-[6px] w-full"
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="flex-1">
                <p className="text-[13px]">Time</p>
                <input
                  type="time"
                  className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 p-2 mt-1 rounded-[6px] w-full"
                  onChange={(e) => setTime(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 w-full">
              <div className="flex-1">
                <p className="text-[13px]">End Date</p>
                <input
                  type="date"
                  className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 p-2 mt-1 rounded-[6px] w-full"
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
              <div className="flex-1">
                <p className="text-[13px]">Time</p>
                <input
                  type="time"
                  className=" outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 p-2 mt-1 rounded-[6px] w-full"
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </div>

            <div className="mt-3">
              <div>
                <p className="text-[13px] mb-3">Event Format</p>
                <div className="flex gap-3 text-[14px]">
                  {/* OFFLINE */}
                  <label
                    className={`bg-[#f3f4f5] flex justify-center items-start gap-3 p-4 border rounded-[5px] cursor-pointer w-full transition shadow-sm
                              ${
                                locationType === "offline"
                                  ? "border-yellow-secondary bg-yellow-light ring-2 ring-yellow-primer/40"
                                  : "border-gray-300 hover:border-gray-400"
                              }
                           `}
                  >
                    <input
                      type="radio"
                      name="locationType"
                      value="offline"
                      checked={locationType === "offline"}
                      onChange={() => setLocationType("offline")}
                      className="hidden"
                    />

                    <div className="flex flex-col items-center">
                      <MapPin width={20} />
                      <p className="text-gray-500 text-[13px] font-medium">
                        In-Person Meet
                      </p>
                    </div>
                  </label>

                  {/* ONLINE */}
                  <label
                    className={`bg-[#f3f4f5] flex justify-center items-start gap-3 p-4 border rounded-[5px] cursor-pointer w-full transition shadow-sm
                                 ${
                                   locationType === "online"
                                   ? "border-yellow-secondary bg-yellow-light ring-2 ring-yellow-primer/40"
                                     : "border-gray-300 hover:border-gray-400"
                                 }
                              `}
                  >
                    <input
                      type="radio"
                      name="locationType"
                      value="online"
                      checked={locationType === "online"}
                      onChange={() => setLocationType("online")}
                      className="hidden"
                    />

                    <div className="flex flex-col items-center">
                      <Video width={20} />
                      <p className="text-gray-500 text-[13px] font-medium">
                        Online Session
                      </p>
                    </div>
                  </label>
                </div>

                <p className="text-[13px] mt-3">
                  Platform Link or Physical Address
                </p>

                {/* OFFLINE */}
                {locationType === "offline" && (
                  <input
                    type="text"
                    className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 w-full p-2 mt-2 rounded-[6px]"
                    placeholder="e.g. Paramount Hotel, Jakarta"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                )}

                {/* ONLINE */}
                {locationType === "online" && (
                  <input
                    type="text"
                    className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 w-full p-2 mt-2 rounded-[6px]"
                    placeholder="Enter meeting link (Zoom, Google Meet, etc)"
                    value={meetingLink}
                    onChange={(e) => setMeetingLink(e.target.value)}
                  />
                )}
              </div>
            </div>

            <div className="border h-[1px] my-8"></div>

            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-yellow-primer/35 p-2">
                <Info width={20} className="text-black" />
              </div>
              <h2 className="font-semibold tracking-wide">Event logistics</h2>
            </div>

            <div className="">
              <p className="text-[13px]">Event Capacity</p>
              <input
                type="number"
                className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 w-full p-2 mt-1 rounded-[6px]"
                placeholder="e.g. 100"
                onChange={(e) => setCapacity(Number(e.target.value))}
              />
            </div>

            <div className="mt-3">
              <p className="text-[13px] mb-3">Pricing Model</p>
              <div className="flex gap-3 text-[14px]">
                <label
                  className={`bg-[#f3f4f5] flex items-center gap-3 p-4 border rounded-[5px] cursor-pointer w-full transition shadow-sm
                              ${
                                priceType === "free"
                                  ? "border-yellow-secondary bg-yellow-light ring-2 ring-yellow-primer/40"
                                  : "border-gray-300 hover:border-gray-400"
                              }
                           `}
                >
                  <input
                    type="radio"
                    name="priceType"
                    value="free"
                    checked={priceType === "free"}
                    onChange={() => handleChangeTypePaid("free")}
                    className="hidden"
                  />

                  <div>
                    <p className="font-semibold">Free</p>
                    <p className="text-gray-500 text-sm">
                      Free event without any fees
                    </p>
                  </div>
                </label>

                {/* PAID */}
                <label
                  className={`bg-[#f3f4f5] flex items-center gap-3 p-4 border rounded-[5px] cursor-pointer w-full transition shadow-sm
                              ${
                                priceType === "paid"
                                  ? "border-yellow-secondary bg-yellow-light ring-2 ring-yellow-primer/40"
                                  : "border-gray-300 hover:border-gray-400"
                              }
                           `}
                >
                  <input
                    type="radio"
                    name="priceType"
                    value="paid"
                    checked={priceType === "paid"}
                    onChange={() => setPriceType("paid")}
                    className="hidden"
                  />

                  <div>
                    <p className="font-semibold">Paid</p>
                    <p className="text-gray-500 text-sm">Paid Event</p>
                  </div>
                </label>
              </div>
              {priceType === "paid" && (
                <div>
                  <div>
                    <p className="text-[13px] mt-3 mb-2">Price (IDR)</p>
                    <input
                      type="text"
                      className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 w-full p-2  rounded-[6px]"
                      placeholder="Enter price"
                      value={price}
                      onChange={handleChangePrice}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="border h-[1px] my-8"></div>

            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-yellow-primer/35 p-2">
                <FileImage width={20} className="text-black" />
              </div>
              <h2 className="font-semibold tracking-wide">Event banner</h2>
            </div>

            {/* Event Image */}
            <div className="mt-3">
              <label
                htmlFor="image-upload"
                className="mt-2 flex h-40 w-full max-w-lg cursor-pointer items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-black/20 bg-white transition hover:border-yellow-secondary hover:bg-yellow-light/50 sm:h-52"
              >
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />

                {preview ? (
                  <img
                    src={preview}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-gray-600">
                    <CirclePlus />
                    <div className="text-center">
                      <p className="text-[12px] font-semibold tracking-wide">
                        Click to upload banner
                      </p>
                      <p className="text-[12px]">PNG, JPG or WebP</p>
                    </div>
                  </div>
                )}
              </label>
            </div>
            <div className="sticky bottom-0 -mx-4 mt-6 flex flex-col-reverse gap-3 border-t border-black/10 bg-[#fafaf8]/95 px-4 py-4 backdrop-blur sm:-mx-7 sm:flex-row sm:justify-end sm:px-7">
              <button
                onClick={() => handleSave()}
                className="w-full rounded-xl bg-yellow-primer px-5 py-3 text-sm font-semibold text-black transition hover:bg-yellow-secondary sm:w-auto"
              >
                Publish Event
              </button>
              <button
                onClick={() => handleSave()}
                className="w-full rounded-xl border border-black/15 bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-black hover:text-white sm:w-auto"
              >
                Save to drafts
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateEvent;
