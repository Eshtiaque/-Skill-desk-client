'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import Loader from '@/components/Loader';
import toast from 'react-hot-toast';

const STATUS_OPTIONS = ['pending', 'paid', 'approved', 'completed', 'cancelled'];

export default function InstructorBookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    if (!['instructor', 'admin'].includes(user.role)) {
      //setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings/instructor');
        setBookings(Array.isArray(data) ? data : data?.bookings || data?.data || []);
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load bookings');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      await api.patch(`/bookings/${bookingId}/status`, { status: newStatus });
      toast.success(`Status updated to ${newStatus}`);
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update status');
    }
  };

  if (user && !['instructor', 'admin'].includes(user.role)) {
    return (
      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-300">
        Access denied. Instructors and admins only.
      </div>
    );
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
          Student Bookings
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Review enrolled students and manage booking statuses ({bookings.length} total).
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-sm text-slate-400">
          No student bookings found yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Workshop</th>
                <th className="px-4 py-3">Fee</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Booking Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/90">
              {bookings.map((b) => {
                const workshop = b.workshop || b.workshopId || {};
                const student = b.student || b.user || {};

                const paymentState = (b.paymentStatus || '').toLowerCase();
                const bookingState = (b.status || '').toLowerCase();

                const isPaid =
                  paymentState === 'paid' ||
                  bookingState === 'paid' ||
                  bookingState === 'approved' ||
                  bookingState === 'completed' ||
                  Boolean(b.transactionId);

                const currentStatus =
                  bookingState === 'pending' && isPaid
                    ? 'paid'
                    : bookingState || (isPaid ? 'paid' : 'pending');

                return (
                  <tr key={b._id} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3">
                      <p className="font-medium text-white">{student.name || 'Student'}</p>
                      <p className="text-xs text-slate-400">{student.email || ''}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-200">{workshop.title || 'Workshop'}</td>
                    <td className="px-4 py-3 font-medium text-emerald-400">
                      {workshop.price > 0 ? `৳${workshop.price}` : 'Free'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          isPaid
                            ? 'bg-emerald-500/15 text-emerald-400'
                            : 'bg-amber-500/15 text-amber-400'
                        }`}
                      >
                        {isPaid ? 'paid' : 'unpaid'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(b._id, e.target.value)}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs capitalize text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}