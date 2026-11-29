import { Link } from "react-router-dom";

const PaymentFailed = () => (
  <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
    <div className="w-full rounded-2xl border bg-white p-8 shadow-md">
      <h1 className="text-2xl font-semibold text-red-700">Payment not completed</h1>
      <p className="mt-3 text-gray-700">
        Your event registration has not been completed. Return to the event page
        to try again.
      </p>
      <Link
        to="/events"
        className="mt-6 inline-flex rounded-md bg-black px-5 py-2 text-white hover:opacity-90"
      >
        Browse events
      </Link>
    </div>
  </main>
);

export default PaymentFailed;
