import {
  CirclePlus,
  Clock5,
  FileImage,
  Info,
  MapPin,
  Video,
  X,
} from "lucide-react";
import ReactQuill from "react-quill";
import { useUpdateEvent } from "./hooks/useUpdateEvent";

type EditEventProps = {
  eventId: number;
  scope: "admin" | "organizer";
  onClose: () => void;
  onUpdated?: () => void;
};

const UpdateEvent = ({
  eventId,
  scope,
  onClose,
  onUpdated,
}: EditEventProps) => {
  const {
    mentors,
    categories,
    statuses,
    eventName,
    setEventName,
    handleSave,
    isSubmitting,
    capacity,
    date,
    categoryId,
    desc,
    endDate,
    endTime,
    handleCertificateChange,
    location,
    locationType,
    meetingLink,
    mentorId,
    preview,
    previewCertificate,
    price,
    priceType,
    setCapacity,
    setCategoryId,
    setDate,
    setDesc,
    setEndDate,
    setEndTime,
    setLocation,
    setMeetingLink,
    setMentorId,
    setStatusId,
    setTime,
    statusId,
    time,
    handleChangePrice,
    handleChangeType,
    handleChangeTypePaid,
    handleImageChange,
  } = useUpdateEvent({ eventId, scope, onClose, onUpdated });

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/40" onClick={onClose} />

        <div className="relative bg-white rounded-lg shadow-lg w-[600px] h-[500px] flex flex-col z-10">
          <div className="flex items-center justify-between p-4 border-b flex-shrink-0">
            <h2 className="text-[19px] font-medium">Update Event</h2>
            <button onClick={onClose}>
              <X />
            </button>
          </div>
          {/* content */}
          <div className="p-4 overflow-y-auto flex-1">
            <div className="mb-4 flex items-center gap-3">
              <div className="bg-[#ffdbcb] px-[8px] py-[5px] rounded-[5px]">
                <Info width={20} color="red" />
              </div>
              <h2 className="font-medium tracking-wide">General Information</h2>
            </div>
            <div className="flex justify-between items-center gap-2">
              <div className="flex-1">
                <p className="text-[13px]">Event Name</p>
                <input
                  type="text"
                  className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 w-full p-2 mt-1 rounded-[6px]"
                  placeholder="Enter event name"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                />
              </div>
              <div className="flex-1">
                <p className="text-[13px]">Status</p>
                <select
                  onChange={(e) => setStatusId(Number(e.target.value))}
                  value={String(statusId)}
                  className="outline-none bg-[#f3f4f5] mt-1 w-full p-2 text-[14px] border border-gray-200 rounded-[6px]"
                >
                  <option value="">Choose status</option>
                  {statuses.map((status) => (
                    <option key={status.id} value={status.id}>
                      {status.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <div className="flex-1">
                <p className="text-[13px] mb-[5px]">Category</p>
                <select
                  className="outline-none bg-[#f3f4f5] mt-1 w-full p-2 text-[14px] border border-gray-200 rounded-[6px]"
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
                <p className="text-[13px] mb-[5px]">Mentor</p>
                <select
                  className="outline-none bg-[#f3f4f5] mt-1 w-full p-2 text-[14px] border border-gray-200 rounded-[6px]"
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

            <div className="mt-3">
              <p className="text-[13px] mb-3">Description</p>
              <ReactQuill
                theme="snow"
                value={desc}
                className="bg-[#f3f4f5] mt-1 [&_.ql-editor]:h-[180px] [&_.ql-editor]:overflow-y-auto"
                onChange={(e) => {
                  setDesc(e);
                }}
              />
            </div>

            <div className="border h-[1px] my-8"></div>

            <div className="mb-4 flex items-center gap-3">
              <div className="bg-[#e0e0ff] px-[8px] py-[5px] rounded-[5px]">
                <Clock5 width={20} color="#343d96" />
              </div>
              <h2 className="font-medium tracking-wide">Time & Location</h2>
            </div>

            {/* Date & Time */}
            <div className="mt-3 flex items-center gap-2 w-full">
              <div className="flex-1">
                <p className="text-[13px]">Start Date</p>
                <input
                  type="date"
                  className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 p-2 mt-1 rounded-[6px] w-full"
                  onChange={(e) => setDate(e.target.value)}
                  value={date}
                />
              </div>
              <div className="flex-1">
                <p className="text-[13px]">Time</p>
                <input
                  type="time"
                  className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 p-2 mt-1 rounded-[6px] w-full"
                  onChange={(e) => setTime(e.target.value)}
                  value={time}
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
                  value={endDate}
                />
              </div>
              <div className="flex-1">
                <p className="text-[13px]">Time</p>
                <input
                  type="time"
                  className="outline-none bg-[#f3f4f5] text-[14px] border border-gray-200 p-2 mt-1 rounded-[6px] w-full"
                  onChange={(e) => setEndTime(e.target.value)}
                  value={endTime}
                />
              </div>
            </div>

            <div className="mt-3">
              <div>
                <p className="text-[13px] mb-1">Location</p>
                <div className="flex gap-3 text-[14px]">
                  {/* OFFLINE */}
                  <label
                    className={`bg-[#f3f4f5] flex justify-center items-start gap-3 p-4 border rounded-[5px] cursor-pointer w-full transition shadow-sm
                              ${
                                locationType === "offline"
                                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                                  : "border-gray-300 hover:border-gray-400"
                              }
                           `}
                  >
                    <input
                      type="radio"
                      name="locationType"
                      value="offline"
                      checked={locationType === "offline"}
                      onChange={() => handleChangeType("offline")}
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
                                     ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                                     : "border-gray-300 hover:border-gray-400"
                                 }
                              `}
                  >
                    <input
                      type="radio"
                      name="locationType"
                      value="online"
                      checked={locationType === "online"}
                      onChange={() => handleChangeType("online")}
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
                    placeholder="Enter event location"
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
              <div className="bg-[#ffdbcb] px-[8px] py-[5px] rounded-[5px]">
                <Info width={20} color="red" />
              </div>
              <h2 className="font-medium tracking-wide">Logistic</h2>
            </div>

            <div className="mt-3">
              <p className="text-[13px]">Event Capacity</p>
              <input
                type="number"
                className="outline-none text-[14px] border border-gray-200 w-full p-2 mt-1 rounded-[6px]"
                placeholder="Enter capacity"
                value={String(capacity)}
                onChange={(e) => setCapacity(Number(e.target.value))}
              />
            </div>

            <div className="mt-3">
              <p className="text-[13px] mb-1">Event Price</p>
              <div className="flex gap-3 text-[14px]">
                {/* FREE */}
                <label
                  className={`bg-[#f3f4f5] flex items-center gap-3 p-4 border rounded-[5px] cursor-pointer w-full transition shadow-sm
                              ${
                                priceType === "free"
                                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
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
                                  ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                                  : "border-gray-300 hover:border-gray-400"
                              }
                           `}
                >
                  <input
                    type="radio"
                    name="priceType"
                    value="paid"
                    checked={priceType === "paid"}
                    onChange={() => handleChangeTypePaid("paid")}
                    className="hidden"
                  />

                  <div>
                    <p className="font-semibold">Paid</p>
                    <p className="text-gray-500 text-sm">Paid Event</p>
                  </div>
                </label>
              </div>
              {priceType === "paid" && (
                <input
                  type="number"
                  inputMode="numeric"
                  className="text-[14px] border border-gray-200 w-full p-2 mt-2 rounded-[6px]"
                  placeholder="Enter price"
                  value={price}
                  onChange={handleChangePrice}
                />
              )}
            </div>

            <div className="border h-[1px] my-8"></div>

            <div className="mb-4 flex items-center gap-3">
              <div className="bg-[#e0e0ff] px-[8px] py-[5px] rounded-[5px]">
                <FileImage width={20} color="#343d96" />
              </div>
              <h2 className="font-medium tracking-wide">Event Banner</h2>
            </div>

            <div className="mt-3">
              <label
                htmlFor="image-upload"
                className="cursor-pointer h-[150px] w-[275px] mt-2 
             rounded-md border border-dashed border-black 
             flex justify-center items-center overflow-hidden"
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
                    <p className="text-[12px]">Image</p>
                  </div>
                )}
              </label>
            </div>
            <div className="mt-3">
              <p className="text-[13px]">Event Certificate</p>
              <label
                htmlFor="image-upload-certif"
                className="cursor-pointer h-[150px] w-[275px] mt-2 
             rounded-md border border-dashed border-black 
             flex justify-center items-center overflow-hidden"
              >
                <input
                  id="image-upload-certif"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleCertificateChange}
                />

                {previewCertificate ? (
                  <img
                    src={previewCertificate}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-gray-600">
                    <CirclePlus />
                    <p className="text-[12px]">Image</p>
                  </div>
                )}
              </label>
            </div>

            <div className="">
              <button
                onClick={handleSave}
                disabled={isSubmitting}
                className="text-[14px] text-white mt-3 w-full bg-green-500 text-center py-2 rounded-[5px]"
              >
                {isSubmitting ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateEvent;
