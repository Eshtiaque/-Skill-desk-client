'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import Loader from '@/components/Loader';
import toast from 'react-hot-toast';

export default function AdminPaymentsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'admin') {
      return;
    }

    const fetchPayments = async () => {
      try {
        const { data } = await api.get('/bookings/instructor');
        setBookings(Array.isArray(data) ? data : data?.bookings || data?.data || []);
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load payments');
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [user]);

  if (user && user.role !== 'admin') {
    return <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-300">Access denied. Admins only.</div>;
  }
  if (loading) return <Loader />;

  const paidBookings = bookings.filter(
    (b) => b.paymentStatus === 'paid' || b.status === 'paid' || b.status === 'completed'
  );
  const totalRevenue = paidBookings.reduce(
    (sum, b) => sum + Number((b.workshop || b.workshopId || {}).price || 0),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
            All Payments
          </h1>
          <p className="mt-1 text-sm text-slate-400">Complete transaction and payment status overview across SkillDesk.</p>
        </div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-right">
          <p className="text-xs text-emerald-300">Total Collected Revenue</p>
          <p className="text-xl font-bold text-emerald-400">৳{totalRevenue}</p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-sm text-slate-400">No payment records found.</div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Workshop</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Transaction ID</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/90">
              {bookings.map((b) => {
                const workshop = b.workshop || b.workshopId || {};
                const student = b.student || b.user || {};
                const isPaid = b.paymentStatus === 'paid' || b.status === 'paid' || b.status === 'completed';
                return (
                  <tr key={b._id} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3">
                      <p className="font-medium text-white">{student.name || 'Student'}</p>
                      <p className="text-xs text-slate-400">{student.email || ''}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-200">{workshop.title || 'Workshop'}</td>
                    <td className="px-4 py-3 font-medium text-emerald-400">{workshop.price > 0 ? `৳${workshop.price}` : 'Free'}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        isPaid ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
                      }`}>
                        {b.paymentStatus || b.status || 'pending'}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-400">
                      {b.transactionId ? `${String(b.transactionId).slice(0, 18)}...` : '—'}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">
                      {b.createdAt ? new Date(b.createdAt).toLocaleDateString('en-GB') : '—'}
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
