'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import Loader from '@/components/Loader';
import toast from 'react-hot-toast';
import { Trash2, ExternalLink } from 'lucide-react';

export default function AdminWorkshopsPage() {
  const { user } = useAuth();
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'admin') {
      return;
    }

    const fetchWorkshops = async () => {
      try {
        const { data } = await api.get('/workshops?limit=100');
        setWorkshops(data?.workshops || data?.data || []);
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load workshops');
      } finally {
        setLoading(false);
      }
    };

    fetchWorkshops();
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this workshop permanently?')) return;
    try {
      await api.delete(`/workshops/${id}`);
      toast.success('Workshop deleted');
      setWorkshops((prev) => prev.filter((w) => w._id !== id));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Delete failed');
    }
  };

  if (user && user.role !== 'admin') {
    return (
      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-300">
        Access denied. Admins only.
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
          All Workshops
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Review and manage all published workshops ({workshops.length} total).
        </p>
      </div>

      {workshops.length === 0 ? (
        <p className="text-sm text-slate-400">No workshops found.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Seats</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-900/90">
              {workshops.map((w) => (
                <tr key={w._id} className="hover:bg-slate-800/30">
                  <td className="px-4 py-3 font-medium text-white">{w.title}</td>
                  <td className="px-4 py-3 text-slate-400">{w.category}</td>
                  <td className="px-4 py-3 font-medium text-emerald-400">
                    {w.price > 0 ? `৳${w.price}` : 'Free'}
                  </td>
                  <td className="px-4 py-3 text-slate-300">
                    {w.availableSeats ?? w.totalSeats} / {w.totalSeats}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/workshops/${w._id}`}
                        className="rounded-lg border border-slate-700 p-1.5 text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        title="View Workshop"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(w._id)}
                        className="rounded-lg bg-rose-600/10 p-1.5 text-rose-400 transition hover:bg-rose-600 hover:text-white"
                        title="Delete Workshop"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
