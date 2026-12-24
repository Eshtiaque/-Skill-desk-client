'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import toast from 'react-hot-toast';
import Loader from '@/components/Loader';
import { ArrowLeft } from 'lucide-react';

const CATEGORIES = [
  'Web Development',
  'AI & Machine Learning',
  'UI/UX Design',
  'Data Science',
  'Mobile Development',
  'Career & Productivity',
];

function EditWorkshopContent() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: CATEGORIES[0],
    price: '',
    totalSeats: '',
    availableSeats: '',
    date: '',
    duration: '',
    image: '',
  });

  useEffect(() => {
    if (!id) return;
    let active = true;

    api
      .get(`/workshops/${id}`)
      .then(({ data }) => {
        if (!active) return;
        const w = data?.workshop || data?.data || data;
        setFormData({
          title: w.title || '',
          description: w.description || '',
          category: w.category || CATEGORIES[0],
          price: w.price ?? '',
          totalSeats: w.totalSeats ?? '',
          availableSeats: w.availableSeats ?? w.totalSeats ?? '',
          date: w.date ? new Date(w.date).toISOString().slice(0, 16) : '',
          duration: w.duration || '',
          image: w.image || '',
        });
      })
      .catch((err) => {
        if (active) toast.error(err?.response?.data?.message || 'Failed to load workshop');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (user && !['instructor', 'admin'].includes(user.role)) {
    return (
      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-rose-300">
        Access denied. Instructors and admins only.
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const payload = {
      ...formData,
      price: Number(formData.price),
      totalSeats: Number(formData.totalSeats),
      availableSeats: Number(formData.availableSeats),
    };

    try {
      await api.patch(`/workshops/${id}`, payload);
      toast.success('Workshop updated successfully!');
      router.push('/dashboard/my-workshops');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Update failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="max-w-2xl space-y-6">
      <Link
        href="/dashboard/my-workshops"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to My Workshops</span>
      </Link>
      <div>
        <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
          Edit Workshop
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Update the details of your published workshop.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm text-slate-300">Workshop Title</label>
          <input name="title" type="text" required value={formData.title} onChange={handleChange}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-slate-300">Description</label>
          <textarea name="description" rows={4} required value={formData.description} onChange={handleChange}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-slate-300">Category</label>
            <select name="category" value={formData.category} onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40">
              {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Date & Time</label>
            <input name="date" type="datetime-local" required value={formData.date} onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm text-slate-300">Price (BDT)</label>
            <input name="price" type="number" min="0" required value={formData.price} onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Total Seats</label>
            <input name="totalSeats" type="number" min="1" required value={formData.totalSeats} onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Available Seats</label>
            <input name="availableSeats" type="number" min="0" required value={formData.availableSeats} onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm text-slate-300">Duration</label>
            <input name="duration" type="text" required value={formData.duration} onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-300">Banner Image URL</label>
            <input name="image" type="url" value={formData.image} onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40" />
          </div>
        </div>
        <button type="submit" disabled={submitting}
          className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 transition hover:from-purple-500 hover:to-pink-500 disabled:opacity-50">
          {submitting ? 'Saving Changes...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}

export default function EditWorkshopPage() {
  return (
    <Suspense fallback={<Loader />}>
      <EditWorkshopContent />
    </Suspense>
  );
}
