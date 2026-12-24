'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Users, Clock, ArrowRight } from 'lucide-react';

export default function WorkshopCard({ workshop }) {
  const seatsLeft = workshop.availableSeats ?? workshop.totalSeats ?? 0;
  const isSoldOut = seatsLeft <= 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 transition hover:border-purple-500/60">
      <div className="relative h-44 w-full overflow-hidden bg-slate-950">
        {workshop.image ? (
          <Image
            src={workshop.image}
            alt={workshop.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 33vw"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-sm font-medium text-purple-300/70">
            {workshop.category}
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-slate-950/80 px-2.5 py-0.5 text-xs font-medium text-purple-300 backdrop-blur-sm">
          {workshop.category}
        </span>

        {isSoldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-rose-600/90 px-2.5 py-0.5 text-xs font-semibold text-white">
            Sold Out
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-lg font-semibold text-white">
            {workshop.title}
          </h3>
          <span className="shrink-0 text-sm font-bold text-emerald-400">
            {workshop.price > 0 ? `৳${workshop.price}` : 'Free'}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-400">
          {workshop.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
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

          {workshop.duration && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-purple-400" />
              {workshop.duration}
            </span>
          )}

          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-purple-400" />
            {seatsLeft} seats left
          </span>
        </div>

        <Link
          href={`/workshops/${workshop._id}`}
          className="mt-5 flex items-center justify-center gap-1.5 rounded-lg bg-slate-800 py-2 text-sm font-medium text-white transition hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600"
        >
          <span>View Details</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
