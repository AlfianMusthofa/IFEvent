import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { API_URL } from "../../service/api";

const CALLBACK_RETRIES = 15;
const CALLBACK_RETRY_DELAY_MS = 2_000;

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const eventId = Number(searchParams.get("eventId"));
  const [qrCode, setQrCode] = useState<string>();
  const [message, setMessage] = useState(
    "Payment received. Confirming it and preparing your ticket...",
  );
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!Number.isInteger(eventId) || eventId <= 0) {
      setMessage("The event information is missing from this payment link.");
      setChecking(false);
      return;
    }

    const accessToken = localStorage.getItem("accessToken");
    if (!accessToken) {
      setMessage(
        "We could not verify this payment session. Sign in to retrieve your ticket if the payment was completed.",
      );
      setChecking(false);
      return;
    }

    let cancelled = false;

    const checkRegistration = async () => {
      for (let attempt = 0; attempt < CALLBACK_RETRIES; attempt += 1) {
        if (cancelled) return;

        try {
          const response = await fetch(`${API_URL}/events/${eventId}/join`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });
          const result = await response.json();

          if (response.ok && typeof result.data?.qrCode === "string") {
            setQrCode(result.data.qrCode);
            setMessage(
              "Your payment is confirmed and your registration is complete.",
            );
            setChecking(false);
            return;
          }

          if (response.status === 401) {
            setMessage(
              "We could not verify this payment session because your session expired. Sign in again to retrieve your ticket.",
            );
            setChecking(false);
            return;
          }

          if (response.status !== 402) {
            setMessage(
              result.message || "We could not retrieve your event ticket yet.",
            );
            setChecking(false);
            return;
          }
        } catch {
          if (attempt === CALLBACK_RETRIES - 1) {
            setMessage(
              "We could not reach the server to confirm your registration. Please refresh this page shortly.",
            );
            setChecking(false);
            return;
          }
        }

        await new Promise((resolve) =>
          window.setTimeout(resolve, CALLBACK_RETRY_DELAY_MS),
        );
      }

      if (!cancelled) {
        setMessage(
          "Payment is still being confirmed. Refresh this page shortly to retrieve your ticket.",
        );
        setChecking(false);
      }
    };

    void checkRegistration();

    return () => {
      cancelled = true;
    };
  }, [eventId]);

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
      <div className="w-full rounded-2xl border bg-white p-8 shadow-md">
        <h1
          className={`text-2xl font-semibold ${qrCode ? "text-green-700" : "text-gray-900"}`}
        >
          {qrCode ? "Payment successful" : "Confirming your payment"}
        </h1>
        <p className="mt-3 text-gray-700" aria-live="polite">
          {message}
        </p>

        {checking && (
          <div
            className="mx-auto mt-5 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-green-700"
            role="status"
            aria-label="Checking payment"
          />
        )}

        {qrCode && (
          <div className="mt-6">
            <img
              src={qrCode}
              alt="Event registration QR ticket"
              className="mx-auto h-56 w-56"
            />
            <p className="mt-3 text-sm text-gray-600">
              Save this QR code and show it at the event.
            </p>
          </div>
        )}

        <Link
          to="/"
          className="mt-6 inline-flex rounded-md bg-black px-5 py-2 text-white hover:opacity-90"
        >
          Browse events
        </Link>
      </div>
    </main>
  );
};

export default PaymentSuccess;
