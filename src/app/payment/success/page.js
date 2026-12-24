'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/axios';
import Loader from '@/components/Loader';
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const bookingId = searchParams.get('bookingId');

  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;

    const verify = async () => {
      if (!sessionId || !bookingId) {
        if (active) {
          setStatus('error');
          setMessage('Missing payment information.');
        }
        return;
      }

      try {
        await api.post('/payments/verify', { sessionId, bookingId });
        if (active) {
          setStatus('success');
          setMessage('Your seat is confirmed and payment has been verified.');
        }
      } catch (err) {
        if (active) {
          setStatus('error');
          setMessage(err?.response?.data?.message || 'Payment verification failed.');
        }
      }
    };

    verify();
    return () => {
      active = false;
    };
  }, [sessionId, bookingId]);

  return (
    <div className="mx-auto mt-16 max-w-md rounded-2xl border border-slate-800 bg-slate-900/90 p-8 text-center">
      {status === 'verifying' && (
        <>
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-fuchsia-400" />
          <h1 className="mt-4 text-xl font-bold text-white">Verifying Payment...</h1>
          <p className="mt-2 text-sm text-slate-400">Please wait a moment.</p>
        </>
      )}

      {status === 'success' && (
        <>
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
          <h1 className="mt-4 text-2xl font-bold text-white">Payment Successful!</h1>
          <p className="mt-2 text-sm text-slate-400">{message}</p>
          <Link
            href="/dashboard/my-bookings"
            className="mt-6 inline-block rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500"
          >
            Go to My Bookings
          </Link>
        </>
      )}

      {status === 'error' && (
        <>
          <XCircle className="mx-auto h-12 w-12 text-rose-400" />
          <h1 className="mt-4 text-2xl font-bold text-white">Verification Issue</h1>
          <p className="mt-2 text-sm text-slate-400">{message}</p>
          <Link
            href="/dashboard/my-bookings"
            className="mt-6 inline-block rounded-lg border border-slate-700 px-6 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
          >
            Back to My Bookings
          </Link>
        </>
      )}
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={<Loader />}
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
