import Link from 'next/link';
import { XCircle } from 'lucide-react';

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto mt-16 max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 text-center">
      <XCircle className="mx-auto h-12 w-12 text-amber-400" />
      <h1 className="mt-4 text-2xl font-bold text-white">Payment Cancelled</h1>
      <p className="mt-2 text-sm text-slate-400">
        No worries — your booking is still pending. You can complete the payment anytime.
      </p>
      <Link
        href="/dashboard/my-bookings"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        Back to My Bookings
      </Link>
    </div>
  );
}
