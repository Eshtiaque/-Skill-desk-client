'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  PlusCircle,
  Users,
  ClipboardList,
  CreditCard,
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    primaryLabel: '',
    primaryValue: 0,
    secondaryLabel: '',
    secondaryValue: 0,
    tertiaryLabel: '',
    tertiaryValue: '—',
  });
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    if (!user) return;
    let active = true;

    const loadStats = async () => {
      try {
        if (user.role === 'student') {
          const { data } = await api.get('/bookings/mine');
          const list = Array.isArray(data) ? data : data?.bookings || data?.data || [];
          const paid = list.filter((b) =>
            [b.paymentStatus, b.status].some((status) =>
              ['paid', 'approved', 'completed'].includes(
                String(status || '').toLowerCase()
              )
            )
          );
          const totalSpent = Number(data?.totalSpend ?? paid.reduce(
            (sum, b) =>
              sum + Number(b.amount ?? (b.workshop || b.workshopId || {}).price ?? 0),
            0
          ));
          if (active) setStats({
            primaryLabel: 'Total Bookings',
            primaryValue: list.length,
            secondaryLabel: 'Paid Enrollments',
            secondaryValue: paid.length,
            tertiaryLabel: 'Total Spent',
            tertiaryValue: `৳${totalSpent}`,
          });
        } else if (user.role === 'instructor') {
          const [wRes, bRes] = await Promise.all([
            api.get('/workshops?limit=100'),
            api.get('/bookings/instructor'),
          ]);
          const allWorkshops = wRes?.data?.workshops || wRes?.data?.data || [];
          const myWorkshops = allWorkshops.filter(
            (w) => w.instructor === user._id || w.instructor?._id === user._id
          );
          const bookings = Array.isArray(bRes?.data)
            ? bRes.data
            : bRes?.data?.bookings || bRes?.data?.data || [];
          const revenue = Number(bRes?.data?.totalEarnings ?? bookings
            .filter((b) =>
              [b.paymentStatus, b.status].some((status) =>
                ['paid', 'approved', 'completed'].includes(
                  String(status || '').toLowerCase()
                )
              )
            )
            .reduce(
              (sum, b) =>
                sum + Number(b.amount ?? (b.workshop || b.workshopId || {}).price ?? 0),
              0
            ));
          if (active) setStats({
            primaryLabel: 'My Workshops',
            primaryValue: myWorkshops.length,
            secondaryLabel: 'Total Bookings',
            secondaryValue: bookings.length,
            tertiaryLabel: 'Earned Revenue',
            tertiaryValue: `৳${revenue}`,
          });
        } else if (user.role === 'admin') {
          const [uRes, wRes, statsRes] = await Promise.all([
            api.get('/admin/users'),
            api.get('/workshops?limit=100'),
            api.get('/admin/stats'),
          ]);
          const users = uRes?.data?.users || uRes?.data?.data || uRes?.data || [];
          const workshops = wRes?.data?.workshops || wRes?.data?.data || [];
          const revenue = Number(statsRes?.data?.data?.totalRevenue ?? 0);
          if (active) setStats({
            primaryLabel: 'Total Users',
            primaryValue: Array.isArray(users) ? users.length : 0,
            secondaryLabel: 'Total Workshops',
            secondaryValue: workshops.length,
            tertiaryLabel: 'Platform Revenue',
            tertiaryValue: `৳${revenue}`,
          });
        }
      } catch (err) {
        console.error('Failed to load dashboard stats:', err.message);
      } finally {
        if (active) setLoadingStats(false);
      }
    };

    loadStats();
    return () => {
      active = false;
    };
  }, [user]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent">
          Welcome back, {user?.name?.split(' ')[0]}!
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          You are logged in as a <span className="font-semibold capitalize text-purple-300">{user?.role}</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500">{stats.primaryLabel || 'Loading...'}</p>
          <p className="mt-2 text-2xl font-bold text-white">{loadingStats ? '—' : stats.primaryValue}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500">{stats.secondaryLabel || 'Loading...'}</p>
          <p className="mt-2 text-2xl font-bold text-purple-300">{loadingStats ? '—' : stats.secondaryValue}</p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500">{stats.tertiaryLabel || 'Loading...'}</p>
          <p className="mt-2 text-2xl font-bold text-emerald-400">{loadingStats ? '—' : stats.tertiaryValue}</p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {user?.role === 'student' && (
            <>
              <Link href="/workshops" className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition hover:border-purple-500">
                <div className="flex items-center gap-3"><BookOpen className="h-5 w-5 text-purple-400" /><div><p className="font-semibold text-white">Browse Workshops</p><p className="text-xs text-slate-400">Find and book upcoming sessions</p></div></div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
              <Link href="/dashboard/my-bookings" className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition hover:border-purple-500">
                <div className="flex items-center gap-3"><CalendarCheck className="h-5 w-5 text-emerald-400" /><div><p className="font-semibold text-white">My Bookings</p><p className="text-xs text-slate-400">Check payment status & pay online</p></div></div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </>
          )}

          {(user?.role === 'instructor' || user?.role === 'admin') && (
            <>
              <Link href="/dashboard/create-workshop" className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition hover:border-purple-500">
                <div className="flex items-center gap-3"><PlusCircle className="h-5 w-5 text-purple-400" /><div><p className="font-semibold text-white">Create Workshop</p><p className="text-xs text-slate-400">Publish a new live workshop</p></div></div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
              <Link href="/dashboard/instructor-bookings" className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition hover:border-purple-500">
                <div className="flex items-center gap-3"><ClipboardList className="h-5 w-5 text-amber-400" /><div><p className="font-semibold text-white">Student Bookings</p><p className="text-xs text-slate-400">Approve or complete enrollments</p></div></div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </>
          )}

          {user?.role === 'admin' && (
            <>
              <Link href="/dashboard/admin/users" className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition hover:border-purple-500">
                <div className="flex items-center gap-3"><Users className="h-5 w-5 text-rose-400" /><div><p className="font-semibold text-white">Manage Users</p><p className="text-xs text-slate-400">Update roles or block accounts</p></div></div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
              <Link href="/dashboard/admin/payments" className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 p-4 transition hover:border-purple-500">
                <div className="flex items-center gap-3"><CreditCard className="h-5 w-5 text-emerald-400" /><div><p className="font-semibold text-white">All Payments</p><p className="text-xs text-slate-400">Monitor transactions & revenue</p></div></div>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
