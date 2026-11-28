import React, { useState } from 'react';
import { 
  ShieldCheck, 
  UtensilsCrossed, 
  Dumbbell, 
  Layers, 
  Users, 
  Sparkles, 
  Lock,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AdminRecipesTab from '../components/admin/AdminRecipesTab';
import AdminWorkoutsTab from '../components/admin/AdminWorkoutsTab';
import AdminCategoriesTab from '../components/admin/AdminCategoriesTab';
import AdminUsersTab from '../components/admin/AdminUsersTab';

const AdminPage = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('recipes'); // 'recipes' | 'workouts' | 'categories' | 'users'

  const tabs = [
    {
      id: 'recipes',
      label: '1. Menu & Resep Makanan',
      shortLabel: 'Resep Makanan',
      icon: UtensilsCrossed,
      desc: 'Tambah, ubah, dan hapus menu makanan lengkap beserta resepnya',
    },
    {
      id: 'workouts',
      label: '2. Gerakan Workout',
      shortLabel: 'Gerakan Workout',
      icon: Dumbbell,
      desc: 'Tambah dan kelola gerakan latihan dengan video MP4 & target otot',
    },
    {
      id: 'categories',
      label: '3. Jenis Workout Kustom',
      shortLabel: 'Jenis Workout',
      icon: Layers,
      desc: 'Tambah kategori workout baru selain Didalam, Diluar, dan Lansia',
    },
    {
      id: 'users',
      label: '4. Akun Pengguna Terdaftar',
      shortLabel: 'Daftar Akun',
      icon: Users,
      desc: 'Melihat seluruh akun yang mendaftar dan mengelola hak role',
    },
  ];

  return (
    <div className="space-y-8 select-none">
      {/* 1. Admin Hero Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#0b1524] via-[#10223b] to-[#152e4d] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        {/* Glow and decoration */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/3 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lime-400/20 text-lime-400 border border-lime-400/30 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-lime-400" />
              <span>Pusat Kendali Administrator</span>
            </div>

            <h1 className="font-gliker text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              PANEL KENDALI <span className="text-lime-400">ADMIN</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Selamat datang di ruang administrator SehatHarian. Kelola menu makanan sehat, resep, variasi gerakan workout, jenis kategori latihan baru, serta pantau seluruh akun yang mendaftar.
            </p>
          </div>

          {/* Current Admin Identity Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center gap-3.5 shrink-0 shadow-inner">
            <img
              src={currentUser?.avatar || '/assets/gambar1.jpg'}
              alt={currentUser?.username}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-lime-400"
            />
            <div>
              <p className="text-xs font-bold text-white flex items-center gap-1.5">
                <span>{currentUser?.username || 'Nadia Candra'}</span>
                <span className="bg-lime-400 text-slate-950 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase">
                  Admin
                </span>
              </p>
              <p className="text-[11px] text-slate-300">{currentUser?.email || 'admin@sehatharian.com'}</p>
              <span className="text-[10px] text-lime-300 font-medium">Hak Akses: Penuh (4 Otoritas)</span>
            </div>
          </div>
        </div>

        {/* 4 Quick Tabs Switcher Pills inside Banner */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-4 border-t border-white/10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 p-3.5 rounded-2xl text-left transition-all ${
                  isActive
                    ? 'bg-lime-400 text-slate-950 font-bold shadow-lg scale-[1.02]'
                    : 'bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white'
                }`}
              >
                <span className={`p-2 rounded-xl shrink-0 ${
                  isActive ? 'bg-slate-950 text-lime-400' : 'bg-white/10 text-slate-300'
                }`}>
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate leading-snug">{tab.shortLabel}</p>
                  <p className={`text-[10px] truncate ${isActive ? 'text-slate-800' : 'text-slate-400'}`}>
                    Otoritas Hak #{tab.id === 'recipes' ? '1' : tab.id === 'workouts' ? '2' : tab.id === 'categories' ? '3' : '4'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Active Tab Content Rendering */}
      <div>
        {activeTab === 'recipes' && <AdminRecipesTab />}
        {activeTab === 'workouts' && <AdminWorkoutsTab />}
        {activeTab === 'categories' && <AdminCategoriesTab />}
        {activeTab === 'users' && <AdminUsersTab />}
      </div>
    </div>
  );
};

export default AdminPage;
