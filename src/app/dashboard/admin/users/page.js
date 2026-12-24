'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/axios';
import Loader from '@/components/Loader';
import toast from 'react-hot-toast';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

export default function ManageUsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'admin') {
      return;
    }

    const fetchUsers = async () => {
      try {
        const { data } = await api.get('/admin/users');
        setUsers(data?.users || data?.data || data || []);
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load users');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [user]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.patch(`/admin/users/${userId}/role`, { role: newRole });
      toast.success(`Role updated to ${newRole}`);
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, role: newRole } : u))
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update role');
    }
  };

  const handleToggleBlock = async (targetUser) => {
    try {
      const { data } = await api.patch(`/admin/users/${targetUser._id}/block`);
      const nextBlocked = data?.user?.isBlocked ?? !targetUser.isBlocked;
      toast.success(nextBlocked ? 'User blocked' : 'User unblocked');
      setUsers((prev) =>
        prev.map((u) =>
          u._id === targetUser._id ? { ...u, isBlocked: nextBlocked } : u
        )
      );
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Action failed');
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
          Manage Users
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Update user roles or manage account access ({users.length} total).
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-800">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-slate-800 bg-slate-950/80 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-900/90">
            {users.map((u) => {
              const isSelf = u._id === user?._id;
              return (
                <tr key={u._id} className="hover:bg-slate-800/30">
                  <td className="px-4 py-3 font-medium text-white">{u.name}</td>
                  <td className="px-4 py-3 text-slate-400">{u.email}</td>
                  <td className="px-4 py-3">
                    <select
                      disabled={isSelf}
                      value={u.role}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs capitalize text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40 disabled:opacity-50"
                    >
                      <option value="student">student</option>
                      <option value="instructor">instructor</option>
                      <option value="admin">admin</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        u.isBlocked
                          ? 'bg-rose-500/15 text-rose-400'
                          : 'bg-emerald-500/15 text-emerald-400'
                      }`}
                    >
                      {u.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      disabled={isSelf}
                      onClick={() => handleToggleBlock(u)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
                        u.isBlocked
                          ? 'bg-emerald-600/15 text-emerald-400 hover:bg-emerald-600 hover:text-white'
                          : 'bg-rose-600/10 text-rose-400 hover:bg-rose-600 hover:text-white'
                      }`}
                    >
                      {u.isBlocked ? (
                        <>
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Unblock</span>
                        </>
                      ) : (
                        <>
                          <ShieldAlert className="h-3.5 w-3.5" />
                          <span>Block</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
