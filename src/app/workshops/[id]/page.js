'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import api from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { ArrowLeft, Calendar, Clock, Users, User } from 'lucide-react';

function WorkshopDetailContent() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();

  const [workshop, setWorkshop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    if (!id) return;
    let active = true;

    api
      .get(`/workshops/${id}`)
      .then(({ data }) => {
        if (active) setWorkshop(data?.workshop || data?.data || data);
      })
      .catch((err) => {
        if (active) toast.error(err?.response?.data?.message || 'Workshop not found');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleBookNow = async () => {
    if (!user) {
      toast.error('Please login to book this workshop');
      router.push('/login');
      return;
    }

    setBooking(true);
    try {
      await api.post('/bookings', { workshopId: workshop._id });
      toast.success('Workshop booked! Redirecting to My Bookings...');
      router.push('/dashboard/my-bookings');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return <p className="py-16 text-center text-slate-400">Loading workshop details...</p>;
  }

  if (!workshop?._id) {
    return (
      <div className="py-16 text-center">
        <p className="text-slate-300">Workshop not found.</p>
        <Link href="/workshops" className="mt-3 inline-block text-sm text-indigo-400 hover:underline">
          Back to Workshops
        </Link>
      </div>
    );
  }

  const seatsLeft = workshop.availableSeats ?? workshop.totalSeats ?? 0;
  const isSoldOut = seatsLeft <= 0;

  return (
    <div className="space-y-6">
      <Link
        href="/workshops"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Workshops</span>
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
            {workshop.image ? (
              <img
                src={workshop.image}
                alt={workshop.title}
                className="h-64 w-full object-cover sm:h-80"
              />
            ) : (
              <div className="flex h-64 w-full items-center justify-center bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-lg font-medium text-indigo-300/70">
                {workshop.category}
              </div>
            )}
          </div>

          <div>
            <span className="inline-block rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-400">
              {workshop.category}
            </span>
            <h1 className="mt-3 text-3xl font-bold text-white">{workshop.title}</h1>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-300">
              {workshop.description}
            </p>
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Workshop Fee</p>
              <p className="mt-1 text-3xl font-extrabold text-emerald-400">
                {workshop.price > 0 ? `৳${workshop.price}` : 'Free'}
              </p>
            </div>

            <div className="space-y-3 border-y border-slate-800 py-4 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-4 w-4 text-indigo-400" />
                <span>
                  {workshop.date
                    ? new Date(workshop.date).toLocaleString('en-GB', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })
                    : 'Date TBD'}
                </span>
              </div>

              {workshop.duration && (
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-indigo-400" />
                  <span>{workshop.duration}</span>
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <Users className="h-4 w-4 text-indigo-400" />
                <span>
                  {seatsLeft} / {workshop.totalSeats} seats available
                </span>
              </div>

              {workshop.instructor?.name && (
                <div className="flex items-center gap-2.5">
                  <User className="h-4 w-4 text-indigo-400" />
                  <span>Instructor: {workshop.instructor.name}</span>
                </div>
              )}
            </div>

            <button
              onClick={handleBookNow}
              disabled={booking || isSoldOut || (user && user.role !== 'student')}
              className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSoldOut
                ? 'Sold Out'
                : booking
                ? 'Booking...'
                : user && user.role !== 'student'
                ? 'Switch to Student to Book'
                : 'Book Now'}
            </button>

            {!user && (
              <p className="text-center text-xs text-slate-500">
                You&apos;ll be asked to login before confirming your seat.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function WorkshopDetailPage() {
  return (
    <Suspense
      fallback={
        <p className="py-16 text-center text-slate-400">
          Loading workshop details...
        </p>
      }
    >
      <WorkshopDetailContent />
    </Suspense>
  );
}
