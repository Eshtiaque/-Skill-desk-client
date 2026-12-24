'use client';

import { Suspense, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  LayoutDashboard,
  PlusCircle,
  BookOpen,
  CalendarCheck,
  Users,
  ShieldCheck,
  ClipboardList,
  CreditCard,
} from 'lucide-react';

function DashboardLayoutContent({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [user, loading, router, pathname]);

  if (loading || !user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-slate-400">
        Loading dashboard...
      </div>
    );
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
    <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
      <aside className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 md:col-span-3 md:min-h-[75vh]">
        <div className="mb-6 border-b border-slate-800 pb-4">
          <p className="truncate font-semibold text-white">{user.name}</p>
          <p className="truncate text-xs text-slate-400">{user.email}</p>
          <span className="mt-2 inline-block rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-xs font-semibold capitalize text-indigo-400">
            {user.role}
          </span>
        </div>
        <nav className="space-y-1.5">
          {allowedLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-600 text-white'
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
      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 md:col-span-9">
        {children}
      </section>
    </div>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<div className="flex min-h-[60vh] items-center justify-center text-slate-400">Loading dashboard...</div>}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}
