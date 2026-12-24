'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Loader from '@/components/Loader';
import {
  LayoutDashboard,
  PlusCircle,
  BookOpen,
  CalendarCheck,
  Users,
  ShieldCheck,
  ClipboardList,
  CreditCard,
  Menu,
  X,
} from 'lucide-react';

function DashboardLayoutContent({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [user, loading, router, pathname]);

  if (loading || !user) {
    return <Loader />;
  }

  const navItems = [
    { label: 'Overview', href: '/dashboard', icon: LayoutDashboard, roles: ['student', 'instructor', 'admin'] },
    { label: 'My Bookings', href: '/dashboard/my-bookings', icon: CalendarCheck, roles: ['student'] },
    { label: 'Create Workshop', href: '/dashboard/create-workshop', icon: PlusCircle, roles: ['instructor', 'admin'] },
    { label: 'My Workshops', href: '/dashboard/my-workshops', icon: BookOpen, roles: ['instructor', 'admin'] },
    { label: 'Student Bookings', href: '/dashboard/instructor-bookings', icon: ClipboardList, roles: ['instructor', 'admin'] },
    { label: 'Manage Users', href: '/dashboard/admin/users', icon: Users, roles: ['admin'] },
    { label: 'All Workshops', href: '/dashboard/admin/workshops', icon: ShieldCheck, roles: ['admin'] },
    { label: 'All Payments', href: '/dashboard/admin/payments', icon: CreditCard, roles: ['admin'] },
  ];

  const allowedLinks = navItems.filter((item) => item.roles.includes(user.role));

  return (
    <>
      <div className="mb-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 md:hidden">
        <div>
          <p className="text-sm font-semibold text-white">Dashboard</p>
          <p className="mt-0.5 text-xs capitalize text-slate-400">{user.role}</p>
        </div>
        <button
          type="button"
          aria-label={isSidebarOpen ? 'Close dashboard menu' : 'Open dashboard menu'}
          aria-expanded={isSidebarOpen}
          aria-controls="dashboard-sidebar"
          onClick={() => setIsSidebarOpen((open) => !open)}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-950 text-slate-200 transition hover:border-purple-500/50 hover:text-white"
        >
          {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close dashboard menu"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
        />
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto rounded-none border border-slate-800 bg-slate-900/95 p-4 shadow-2xl shadow-black/30 transition-transform duration-300 md:static md:visible md:z-auto md:col-span-3 md:min-h-[75vh] md:w-auto md:translate-x-0 md:rounded-2xl md:shadow-none ${
          isSidebarOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="min-w-0">
            <p className="truncate font-semibold text-white">{user.name}</p>
            <p className="truncate text-xs text-slate-400">{user.email}</p>
            <span className="mt-2 inline-block rounded-full bg-purple-500/15 px-2.5 py-0.5 text-xs font-semibold capitalize text-purple-300">
              {user.role}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close dashboard menu"
            onClick={() => setIsSidebarOpen(false)}
            className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white md:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="space-y-1.5">
          {allowedLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600/90 to-pink-600/90 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
      <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 md:col-span-9">
        {children}
      </section>
      </div>
    </>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<Loader />}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
