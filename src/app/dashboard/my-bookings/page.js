'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import Loader from '@/components/Loader';
import toast from 'react-hot-toast';
import { Calendar, Trash2, ExternalLink, CreditCard } from 'lucide-react';

export default function MyBookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState(null);

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings/mine');
        setBookings(
          Array.isArray(data)
            ? data
            : data?.bookings || data?.data || []
        );
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const handlePayNow = async (bookingId) => {
    setPayingId(bookingId);
    try {
      const { data } = await api.post('/payments/create-checkout-session', {
        bookingId,
      });

      if (data?.free) {
        toast.success(data.message || 'Enrolled for free!');
        const { data: refreshed } = await api.get('/bookings/mine');
        setBookings(
          Array.isArray(refreshed)
            ? refreshed
            : refreshed?.bookings || refreshed?.data || []
        );
        return;
      }

      if (data?.url) {
        window.open(data.url, '_self');
      } else {
        toast.error('Could not start payment session');
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Payment failed to start');
    } finally {
      setPayingId(null);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    try {
      await api.delete(`/bookings/${bookingId}`);
      toast.success('Booking cancelled');
      setBookings((prev) => prev.filter((b) => b._id !== bookingId));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Cancel failed');
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
          My Bookings
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Track your booked workshops and complete pending payments.
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
          <p className="text-slate-400">You haven&apos;t booked any workshops yet.</p>
          <Link
            href="/workshops"
            className="mt-3 inline-block text-sm font-medium text-purple-400 hover:underline"
          >
            Browse Workshops
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const workshop = b.workshop || b.workshopId || {};
            const isPaid = b.paymentStatus === 'paid' || b.status === 'paid';

            return (
              <div
                key={b._id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/90 p-5 sm:flex-row sm:items-center"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {workshop.title || 'Workshop'}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        isPaid
                          ? 'bg-emerald-500/15 text-emerald-400'
                          : 'bg-amber-500/15 text-amber-400'
                      }`}
                    >
                      {b.paymentStatus || b.status || 'pending'}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-purple-400" />
                      {workshop.date
                        ? new Date(workshop.date).toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })
                        : 'TBD'}
                    </span>
                    <span className="font-medium text-emerald-400">
                      {workshop.price > 0 ? `৳${workshop.price}` : 'Free'}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {workshop._id && (
                    <Link
                      href={`/workshops/${workshop._id}`}
                      className="flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Details</span>
                    </Link>
                  )}

                  {!isPaid && (
                    <>
                      <button
                        disabled={payingId === b._id}
                        onClick={() => handlePayNow(b._id)}
                        className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500 disabled:opacity-50"
                      >
                        <CreditCard className="h-3.5 w-3.5" />
                        <span>{payingId === b._id ? 'Redirecting...' : 'Pay Now'}</span>
                      </button>

                      <button
                        onClick={() => handleCancel(b._id)}
                        className="flex items-center gap-1 rounded-lg bg-rose-600/10 px-3 py-1.5 text-xs font-medium text-rose-400 transition hover:bg-rose-600 hover:text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Cancel</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
