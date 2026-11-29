import { useState } from "react";
import { useHistory } from "../hook/useHistory";
import { useCertificate } from "../hook/useCertificate";
import { useCheckMyReview } from "../hook/useReview";
import { formatEventDate } from "../../../utils/date";
import { Download, Search, Video } from "lucide-react";
import Pagination from "../../../components/Pagination";
import QrModal from "../QrModal";
import ReviewFormModal from "../ReviewFormModal";

const HistoryEvents = () => {
  const [qrModal, setQrModal] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedTicketEvent, setSelectedTicketEvent] = useState<any>(null);
  const [modalReview, setModalReview] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<number | null>(null);

  const { events, page, setPage, totalPages, search, setSearch } = useHistory();

  const { handleCertificateDownload } = useCertificate();

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const { reviews } = useCheckMyReview(events);

  return (
    <>
      <section className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-secondary">
              Your activity
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Event history
              </h2>
              <span className="rounded-full bg-yellow-light px-2.5 py-1 text-xs font-semibold text-gray-700">
                {events.length}
              </span>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Keep track of the events you have joined.
            </p>
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">Search events</span>
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              placeholder="Search your events"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-yellow-secondary focus:bg-white focus:ring-4 focus:ring-yellow-primer/15"
            />
          </label>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-[850px] w-full border-collapse text-left">
              <thead className="bg-gray-50">
                <tr>
                  {[
                    "Event",
                    "Date",
                    "Status",
                    "Location",
                    "Certificate",
                    "Review",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="whitespace-nowrap px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {events.map((event) => (
                  <tr
                    key={event.id}
                    className="transition-colors hover:bg-yellow-light/30"
                  >
                    <td className="max-w-[290px] px-5 py-4">
                      <p className="line-clamp-2 text-sm font-semibold leading-5 text-gray-900">
                        {event.title}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-gray-600">
                      {formatEventDate(event.startAt)}{" "}
                      <span className="text-gray-400">WIB</span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${event.status.name === "Active" ? "bg-emerald-50 text-emerald-700" : event.status.name === "Ended" ? "bg-gray-100 text-gray-600" : "bg-yellow-light text-gray-700"}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${event.status.name === "Active" ? "bg-emerald-500" : event.status.name === "Ended" ? "bg-gray-400" : "bg-yellow-secondary"}`}
                        />
                        {event.status.name}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">
                      {event.locationType === "online" ? (
                        <a
                          className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-yellow-secondary hover:bg-yellow-light"
                          href={event.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Video size={14} /> Join online
                        </a>
                      ) : (
                        <button
                          onClick={() => {
                            setQrModal(true);
                            setSelectedTicket(
                              event.EventParticipantModels?.[0]?.ticketCode,
                            );
                            setSelectedTicketEvent(event);
                          }}
                          className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 transition hover:border-yellow-secondary hover:bg-yellow-light"
                        >
                          View ticket
                        </button>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {event.Certificates.length > 0 &&
                      event.status.name === "Ended" ? (
                        <button
                          aria-label={`Download certificate for ${event.title}`}
                          onClick={() => handleCertificateDownload(event.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-yellow-secondary hover:bg-yellow-primer hover:text-black"
                        >
                          <Download size={16} />
                        </button>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      {event.status.name !== "Active" ? (
                        <button
                          onClick={() => {
                            setSelectedEventId(event.id);
                            setModalReview(true);
                          }}
                          className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition ${reviews[event.id] ? "bg-emerald-50 text-emerald-700" : "bg-black text-white hover:bg-yellow-primer hover:text-black"}`}
                        >
                          {reviews[event.id] ? "Reviewed" : "Leave a review"}
                        </button>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                  </tr>
                ))}
                {events.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-14 text-center">
                      <p className="text-sm font-semibold text-gray-800">
                        No events found
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Try a different search term or check back after joining
                        an event.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="flex justify-center pt-2 text-[14px]">
        <Pagination
          onNext={handleNext}
          onPrev={handlePrev}
          page={page}
          totalPages={totalPages}
        />
      </div>

      {qrModal && (
        <QrModal
          onClose={() => setQrModal(false)}
          ticketCode={selectedTicket}
          eventTitle={selectedTicketEvent?.title ?? "Event ticket"}
          startAt={selectedTicketEvent?.startAt ?? ""}
          location={selectedTicketEvent?.location ?? ""}
          status={selectedTicketEvent?.status?.name ?? "Registered"}
        />
      )}

      {modalReview && (
        <ReviewFormModal
          onClose={() => setModalReview(false)}
          eventId={selectedEventId}
        />
      )}
    </>
  );
};

export default HistoryEvents;
