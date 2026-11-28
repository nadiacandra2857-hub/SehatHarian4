import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  ShieldCheck, 
  UserCheck, 
  User, 
  Calendar, 
  Briefcase, 
  Check, 
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { fetchRegisteredUsers, updateUserRole } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const AdminUsersTab = () => {
  const { currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('semua');
  const [ageGroupFilter, setAgeGroupFilter] = useState('semua');
  const [feedback, setFeedback] = useState({ id: null, message: '' });

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const data = await fetchRegisteredUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggleRole = async (targetUser) => {
    const newRole = targetUser.role === 'admin' ? 'user' : 'admin';
    try {
      await updateUserRole(targetUser.id, newRole);
      setFeedback({
        id: targetUser.id,
        message: `Hak akun '${targetUser.username}' diubah menjadi '${newRole.toUpperCase()}'.`
      });
      await loadUsers();
      setTimeout(() => setFeedback({ id: null, message: '' }), 3000);
    } catch (err) {
      alert(err.message || 'Gagal mengubah role');
    }
  };

  // Stats calculation
  const totalUsers = users.length;
  const adminCount = users.filter(u => u.role === 'admin').length;
  const adultCount = users.filter(u => u.ageGroup === 'dewasa').length;
  const seniorCount = users.filter(u => u.ageGroup === 'lansia').length;

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    const matchSearch = !searchQuery.trim() ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRole = roleFilter === 'semua' || u.role === roleFilter;
    const matchAge = ageGroupFilter === 'semua' || u.ageGroup === ageGroupFilter;
    return matchSearch && matchRole && matchAge;
  });

  return (
    <div className="space-y-6">
      {/* 1. Header & Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="bg-white dark:bg-navy-900 rounded-[26px] p-5 border border-slate-200/70 dark:border-navy-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Akun Terdaftar</p>
            <h3 className="font-gliker text-3xl font-black text-slate-900 dark:text-white mt-1">
              {totalUsers}
            </h3>
            <span className="text-[10px] text-lime-600 dark:text-lime-400 font-semibold mt-1 inline-block">
              Pengguna Aktif Platform
            </span>
          </div>
          <span className="p-3.5 rounded-2xl bg-lime-100 dark:bg-lime-950/70 text-lime-600 dark:text-lime-400">
            <Users className="w-6 h-6" />
          </span>
        </div>

        {/* Admin Accounts */}
        <div className="bg-white dark:bg-navy-900 rounded-[26px] p-5 border border-slate-200/70 dark:border-navy-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Pengguna Admin</p>
            <h3 className="font-gliker text-3xl font-black text-slate-900 dark:text-white mt-1">
              {adminCount}
            </h3>
            <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold mt-1 inline-block">
              Hak Akses Penuh
            </span>
          </div>
          <span className="p-3.5 rounded-2xl bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400">
            <ShieldCheck className="w-6 h-6" />
          </span>
        </div>

        {/* Adult Users */}
        <div className="bg-white dark:bg-navy-900 rounded-[26px] p-5 border border-slate-200/70 dark:border-navy-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Golongan Dewasa</p>
            <h3 className="font-gliker text-3xl font-black text-slate-900 dark:text-white mt-1">
              {adultCount}
            </h3>
            <span className="text-[10px] text-slate-400 font-semibold mt-1 inline-block">
              Usia &lt; 60 Tahun
            </span>
          </div>
          <span className="p-3.5 rounded-2xl bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300">
            <UserCheck className="w-6 h-6" />
          </span>
        </div>

        {/* Senior Users */}
        <div className="bg-white dark:bg-navy-900 rounded-[26px] p-5 border border-slate-200/70 dark:border-navy-800 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Golongan Lansia</p>
            <h3 className="font-gliker text-3xl font-black text-slate-900 dark:text-white mt-1">
              {seniorCount}
            </h3>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 inline-block">
              Usia ≥ 60 Tahun
            </span>
          </div>
          <span className="p-3.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400">
            <Sparkles className="w-6 h-6" />
          </span>
        </div>
      </div>

      {/* 2. Feedback Notification */}
      {feedback.message && (
        <div className="p-4 rounded-2xl bg-lime-50 dark:bg-lime-950/60 border border-lime-200 dark:border-lime-900 text-lime-800 dark:text-lime-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-lime-600" />
          <span>{feedback.message}</span>
        </div>
      )}

      {/* 3. Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-navy-900 p-4 rounded-3xl border border-slate-200/70 dark:border-navy-800 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama pengguna atau email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Role filter */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-navy-800 rounded-full">
            {['semua', 'admin', 'user'].map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all ${
                  roleFilter === r
                    ? 'bg-slate-900 text-white dark:bg-lime-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {r === 'semua' ? 'Semua Role' : r}
              </button>
            ))}
          </div>

          {/* Age filter */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-navy-800 rounded-full">
            {['semua', 'dewasa', 'lansia'].map((a) => (
              <button
                key={a}
                onClick={() => setAgeGroupFilter(a)}
                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all ${
                  ageGroupFilter === a
                    ? 'bg-slate-900 text-white dark:bg-lime-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {a === 'semua' ? 'Semua Usia' : a}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Table of Registered Users */}
      <div className="bg-white dark:bg-navy-900 rounded-[28px] border border-slate-200/70 dark:border-navy-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-navy-800 bg-slate-50/60 dark:bg-navy-950/40 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <th className="py-4 px-6">Pengguna</th>
                <th className="py-4 px-4">Email</th>
                <th className="py-4 px-4">Tgl Lahir & Usia</th>
                <th className="py-4 px-4">Golongan</th>
                <th className="py-4 px-4">Tgl Daftar</th>
                <th className="py-4 px-4">Role</th>
                <th className="py-4 px-6 text-right">Tindakan Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800 text-xs">
              {filteredUsers.map((u) => {
                const birthYear = u.birthDate ? new Date(u.birthDate).getFullYear() : 2000;
                const approxAge = new Date().getFullYear() - birthYear;
                const isAdmin = u.role === 'admin';
                const isCurrentLoggedIn = currentUser?.id === u.id || currentUser?.username === u.username;

                return (
                  <tr key={u.id} className="hover:bg-slate-50/70 dark:hover:bg-navy-800/40 transition-colors">
                    {/* Username & Avatar */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar || '/assets/gambar1.jpg'}
                          alt={u.username}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-navy-700 shadow-sm"
                        />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            <span>{u.username}</span>
                            {isCurrentLoggedIn && (
                              <span className="text-[9px] font-semibold bg-lime-100 text-lime-800 dark:bg-lime-950 dark:text-lime-300 px-1.5 py-0.5 rounded-md">
                                Anda
                              </span>
                            )}
                          </p>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {u.id}</span>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-4 px-4 font-medium text-slate-600 dark:text-slate-300">
                      {u.email}
                    </td>

                    {/* Birth Date & Age */}
                    <td className="py-4 px-4">
                      <p className="text-slate-800 dark:text-slate-200">{u.birthDate || '-'}</p>
                      <span className="text-[10px] text-slate-400">± {approxAge} Tahun</span>
                    </td>

                    {/* Golongan Usia & Kesibukan */}
                    <td className="py-4 px-4">
                      <div className="flex flex-col gap-1 items-start">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          u.ageGroup === 'lansia'
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                        }`}>
                          {u.ageGroup || 'dewasa'}
                        </span>
                        <span className="text-[10px] text-slate-400 capitalize">
                          {u.activityGroup === 'dalam_rumah' ? 'Di Dalam Rumah' : 'Di Luar Rumah'}
                        </span>
                      </div>
                    </td>

                    {/* Joined Date */}
                    <td className="py-4 px-4 text-slate-500 dark:text-slate-400 font-medium">
                      {u.joinedDate || '2026-09-01'}
                    </td>

                    {/* Role Badge */}
                    <td className="py-4 px-4">
                      {isAdmin ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                          <ShieldCheck className="w-3 h-3 text-amber-600" />
                          ADMIN
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 dark:bg-navy-800 dark:text-slate-300">
                          <User className="w-3 h-3 text-slate-400" />
                          USER
                        </span>
                      )}
                    </td>

                    {/* Actions: Toggle Role */}
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => handleToggleRole(u)}
                        disabled={isCurrentLoggedIn}
                        title={isAdmin ? 'Ubah menjadi User Biasa' : 'Jadikan Admin'}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          isCurrentLoggedIn
                            ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 dark:bg-navy-800'
                            : isAdmin
                              ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-slate-300'
                              : 'bg-lime-500 hover:bg-lime-400 text-slate-950 shadow-sm'
                        }`}
                      >
                        {isAdmin ? 'Jadikan User' : 'Jadikan Admin'}
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="7" className="py-8 text-center text-slate-400">
                    Tidak ada akun pengguna yang cocok dengan kriteria pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsersTab;
