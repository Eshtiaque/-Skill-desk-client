'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import Loader from '@/components/Loader';
import toast from 'react-hot-toast';
import { PlusCircle, Trash2, Pencil, Users, Calendar } from 'lucide-react';

export default function MyWorkshopsPage() {
  const { user } = useAuth();
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const loadWorkshops = async () => {
      try {
        const { data } = await api.get('/workshops?limit=100');
        const list = data?.workshops || data?.data || [];
        const mine =
          user.role === 'admin'
            ? list
            : list.filter(
                (w) =>
                  w.instructor === user._id ||
                  w.instructor?._id === user._id
              );
        setWorkshops(mine);
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load workshops');
      } finally {
        setLoading(false);
      }
    };

    loadWorkshops();
  }, [user]);

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this workshop?')) return;
    try {
      await api.delete(`/workshops/${id}`);
      toast.success('Workshop deleted');
      setWorkshops((prev) => prev.filter((w) => w._id !== id));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Delete failed');
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
            My Workshops
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Create, edit, or delete your published workshops.
          </p>
        </div>

        <Link
          href="/dashboard/create-workshop"
          className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500"
        >
          <PlusCircle className="h-4 w-4" />
          <span>New Workshop</span>
        </Link>
      </div>

      {workshops.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center">
          <p className="text-slate-400">No workshops published yet.</p>
          <Link
            href="/dashboard/create-workshop"
            className="mt-3 inline-block text-sm font-medium text-purple-400 hover:underline"
          >
            Create your first workshop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {workshops.map((w) => (
            <div
              key={w._id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-purple-500/15 px-2.5 py-0.5 text-xs font-medium text-purple-300">
                    {w.category}
                  </span>
                  <span className="text-sm font-bold text-emerald-400">
                    {w.price > 0 ? `৳${w.price}` : 'Free'}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-white">{w.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-slate-400">
                  {w.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {w.date ? new Date(w.date).toLocaleDateString() : 'TBD'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {w.availableSeats ?? w.totalSeats} / {w.totalSeats} seats left
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-800 pt-3">
                <Link
                  href={`/dashboard/edit-workshop/${w._id}`}
                  className="flex items-center gap-1 rounded-lg bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-300 transition hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 hover:text-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </Link>
                <button
                  onClick={() => handleDelete(w._id)}
                  className="flex items-center gap-1 rounded-lg bg-rose-600/10 px-3 py-1.5 text-xs font-medium text-rose-400 transition hover:bg-rose-600 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
