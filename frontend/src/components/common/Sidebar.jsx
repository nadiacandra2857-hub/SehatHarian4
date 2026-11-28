import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Dumbbell, UtensilsCrossed, Moon, Droplet, ShieldCheck, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import LogoutConfirmModal from './LogoutConfirmModal';

const Sidebar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const isAdmin = currentUser?.role === 'admin';

  const navItems = [
    { to: '/dashboard', label: 'Beranda', icon: Home },
    { to: '/workout', label: 'Workout', icon: Dumbbell },
    { to: '/resep-sehat', label: 'Resep Sehat', icon: UtensilsCrossed },
    { to: '/jadwal-tidur', label: 'Jadwal Tidur', icon: Moon },
    { to: '/target-minum', label: 'Target Minum', icon: Droplet },
  ];

  if (isAdmin) {
    navItems.push({
      to: '/admin',
      label: 'Admin Panel',
      icon: ShieldCheck,
      badge: 'ADMIN',
    });
  }

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 min-w-[16rem] bg-gradient-to-b from-[#0f1d31] via-[#13253e] to-[#182f4d] text-white flex flex-col justify-between p-6 shadow-2xl relative select-none">
      <div className="space-y-8">
        {/* Brand header in sidebar */}
        <div className="flex items-center gap-3 px-2 py-3 border-b border-white/10">
          <img 
            src="/assets/LogoSehatHarian.png" 
            alt="Logo SehatHarian" 
            className="w-10 h-10 object-contain drop-shadow" 
          />
          <div>
            <h1 className="font-gliker font-bold text-xl tracking-tight text-white flex items-center">
              Sehat<span className="text-lime-400">Harian</span>
            </h1>
            <p className="text-[10px] text-slate-300 font-medium tracking-wider uppercase">Platform Hidup Sehat</p>
          </div>
        </div>

        {/* Navigation links matching reference */}
        <nav className="space-y-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between px-5 py-3.5 rounded-2xl font-medium text-base transition-all duration-200 group ${
                    isActive
                      ? 'bg-lime-500 text-slate-950 font-semibold shadow-lg shadow-lime-500/30 translate-x-1'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-4">
                      <Icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-slate-950' : 'text-slate-300'}`} />
                      <span className="tracking-wide">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                        isActive ? 'bg-slate-950 text-lime-400' : 'bg-lime-400 text-slate-950'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar bottom indicator & Logout */}
      <div className="space-y-3 pt-4">
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-xs text-slate-300 space-y-1">
          <div className="flex items-center justify-between">
            <p className="font-semibold text-lime-400">Kebiasaan Harian</p>
            {isAdmin && (
              <span className="text-[9px] font-bold text-amber-300 uppercase">Mode Admin</span>
            )}
          </div>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            Konsistensi kecil setiap hari membangun tubuh yang prima dan sehat.
          </p>
        </div>

        <button
          onClick={() => setShowLogoutModal(true)}
          className="w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl font-medium text-sm text-red-300 hover:text-white hover:bg-red-500/20 border border-red-500/20 transition-all duration-200 group"
          title="Keluar dari Akun"
        >
          <LogOut className="w-5 h-5 text-red-400 group-hover:text-red-300 transition-transform group-hover:-translate-x-1" />
          <span className="font-semibold tracking-wide">Keluar</span>
        </button>
      </div>

      {/* Logout Confirmation Modal */}
      <LogoutConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </aside>
  );
};

export default Sidebar;
