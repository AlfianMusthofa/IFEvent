import { useRef } from "react";
import { Download, Share2, Ticket, X } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

interface QrModalProps {
  onClose: () => void;
  ticketCode: string | null;
  eventTitle: string;
  startAt: string;
  location: string;
  status: string;
}

const QrModal = ({ onClose, ticketCode, eventTitle, startAt, location, status }: QrModalProps) => {
  const qrRef = useRef<HTMLDivElement>(null);
  const date = startAt
    ? new Date(startAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })
    : "—";
  const time = startAt
    ? new Date(startAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", hour12: false })
    : "—";

  const handleDownload = () => {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `ticket-${ticketCode || "qr"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const handleShare = async () => {
    if (!ticketCode) return;
    const text = `Tiket ${eventTitle} — ${ticketCode}`;
    if (navigator.share) {
      await navigator.share({ title: eventTitle, text });
    } else {
      await navigator.clipboard.writeText(text);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-4" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-label="E-ticket" className="relative w-full max-w-[430px] overflow-hidden rounded-[24px] bg-white shadow-2xl sm:rounded-[28px]">
        <header className="relative overflow-hidden bg-slate-950 px-5 pb-5 pt-5 text-white sm:px-6 sm:pb-6">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-28 h-64 w-64 rounded-full border-[38px] border-yellow-primer/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 right-12 h-28 w-28 rounded-full bg-yellow-primer/90" />
          <button onClick={onClose} aria-label="Close ticket" className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 sm:right-5 sm:top-5">
            <X size={19} />
          </button>
          <div className="relative z-[1]">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em]"><Ticket size={14} /> E-TICKET</span>
            <h2 className="mt-3 max-w-[82%] line-clamp-2 text-xl font-bold leading-tight sm:text-2xl">{eventTitle}</h2>
            <p className="mt-1 text-xs text-white/65">ElevateHub event pass</p>
          </div>
        </header>

        <div className="grid grid-cols-2 gap-x-4 gap-y-3 px-5 py-4 sm:px-6">
          <div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gray-500">Tanggal</p><p className="mt-0.5 text-sm font-semibold text-slate-950">{date}</p></div>
          <div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gray-500">Waktu</p><p className="mt-0.5 text-sm font-semibold text-slate-950">{time} WIB</p></div>
          <div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gray-500">Lokasi</p><p className="mt-0.5 line-clamp-1 text-sm font-semibold text-slate-950">{location || "—"}</p></div>
          <div><p className="text-[10px] font-bold uppercase tracking-[0.12em] text-gray-500">Status</p><span className="mt-0.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />{status}</span></div>
        </div>

        <div className="relative mx-5 border-t-2 border-dashed border-violet-100 sm:mx-6">
          <span className="absolute -left-[25px] -top-[10px] h-[18px] w-[18px] rounded-full bg-slate-100" />
          <span className="absolute -right-[25px] -top-[10px] h-[18px] w-[18px] rounded-full bg-slate-100" />
        </div>

        <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
          {ticketCode ? (
            <>
              <div ref={qrRef} className="mx-auto flex w-fit rounded-2xl bg-violet-50 p-2.5 ring-1 ring-violet-100 [&>canvas]:rounded-lg [&>canvas]:bg-white [&>canvas]:p-1.5">
                <QRCodeCanvas value={ticketCode} size={160} level="H" includeMargin />
              </div>
              <p className="mt-3 text-center text-sm font-semibold text-slate-950">Tunjukkan QR ini saat check-in</p>
              <p className="mt-0.5 break-all text-center text-xs text-gray-500">{ticketCode}</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <button onClick={handleDownload} className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-3 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"><Download size={17} /> Simpan</button>
                <button onClick={handleShare} className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-violet-100 px-3 py-3 text-sm font-semibold text-slate-950 transition hover:border-violet-200 hover:bg-violet-50"><Share2 size={17} /> Bagikan</button>
              </div>
            </>
          ) : <p className="py-8 text-center text-sm text-gray-500">Kode tiket belum tersedia.</p>}
        </div>
      </section>
    </div>
  );
};

export default QrModal;
