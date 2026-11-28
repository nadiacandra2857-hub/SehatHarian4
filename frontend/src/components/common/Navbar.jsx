import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Moon, Sun, Check, ExternalLink, X, LogOut, User, ChevronDown, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';
import LogoutConfirmModal from './LogoutConfirmModal';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { 
    notifications, 
    unreadCount, 
    markAsRead, 
    markAllAsRead, 
    clearNotification,
    requestBrowserPermission 
  } = useNotification();
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dropdownRef = useRef(null);
  const profileDropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-4 z-40 px-6 py-2">
      {/* Top Navbar Shape (Shape Putih sesuai acuan) */}
      <div className="bg-white/95 dark:bg-navy-900/95 backdrop-blur-md rounded-full px-6 py-3 shadow-[0_4px_25px_rgba(0,0,0,0.06)] border border-slate-100 dark:border-navy-800 flex items-center justify-between transition-colors">
        
        {/* Left: Platform Logo & Title */}
        <Link to="/dashboard" className="flex items-center gap-3 group">
          <img 
            src="/assets/LogoSehatHarian.png" 
            alt="Logo SehatHarian" 
            className="w-9 h-9 object-contain drop-shadow transition-transform group-hover:scale-105" 
          />
          <span className="font-gliker font-bold text-xl tracking-tight text-slate-800 dark:text-white">
            Sehat<span className="text-lime-500">Harian</span>
          </span>
        </Link>

        {/* Right Section: Theme Toggle, Notifications, Profile Avatar */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Admin Panel Quick Pill (Visible to Admin only) */}
          {currentUser?.role === 'admin' && (
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-slate-900 text-lime-400 dark:bg-lime-400 dark:text-slate-950 text-xs font-bold shadow-md hover:scale-105 transition-all"
              title="Pusat Kendali Admin"
            >
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Admin Panel</span>
            </Link>
          )}

          {/* Theme Quick Toggle */}
          <button
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
            className="p-2.5 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Notification Bell Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setShowNotifications(prev => !prev)}
              className="relative p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
              title="Notifikasi"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-white dark:ring-navy-900 animate-pulse" />
              )}
            </button>

            {/* Notification Dropdown Panel */}
            {showNotifications && (
              <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white dark:bg-navy-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-navy-800 p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-800 dark:text-white text-base">Notifikasi</h3>
                    {unreadCount > 0 && (
                      <span className="bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400 text-xs px-2 py-0.5 rounded-full font-semibold">
                        {unreadCount} baru
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      className="text-xs text-lime-600 dark:text-lime-400 hover:underline font-medium"
                    >
                      Tandai dibaca
                    </button>
                  )}
                </div>

                {/* Notifications list */}
                <div className="max-h-80 overflow-y-auto space-y-2.5 py-3">
                  {notifications.length === 0 ? (
                    <p className="text-center text-xs text-slate-400 py-6">Tidak ada notifikasi saat ini.</p>
                  ) : (
                    notifications.map(n => (
                      <div 
                        key={n.id}
                        onClick={() => markAsRead(n.id)}
                        className={`p-3 rounded-2xl transition-all cursor-pointer relative group ${
                          n.read 
                            ? 'bg-slate-50 dark:bg-navy-800/50 opacity-75' 
                            : 'bg-lime-50/70 dark:bg-lime-950/20 border-l-4 border-lime-500 shadow-sm'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-semibold text-xs text-slate-800 dark:text-white">{n.title}</h4>
                          <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.time}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-snug">{n.message}</p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            clearNotification(n.id);
                          }}
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-opacity"
                          title="Hapus"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Browser permission button */}
                <div className="pt-2 border-t border-slate-100 dark:border-navy-800 flex justify-between items-center text-xs">
                  <button 
                    onClick={requestBrowserPermission}
                    className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 text-[11px] flex items-center gap-1"
                  >
                    <span>Izin Notifikasi Browser</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                  <Link 
                    to="/jadwal-tidur"
                    onClick={() => setShowNotifications(false)}
                    className="text-lime-600 dark:text-lime-400 hover:underline font-medium text-[11px]"
                  >
                    Atur Pengingat
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill Avatar & Dropdown */}
          <div className="relative" ref={profileDropdownRef}>
            <button
              onClick={() => setShowProfileMenu(prev => !prev)}
              className="flex items-center gap-2 pl-1.5 pr-2.5 sm:pr-3 py-1 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-slate-200 dark:hover:bg-navy-700 transition-all border border-slate-200/60 dark:border-navy-700 focus:outline-none"
              title="Menu Akun"
            >
              <img 
                src={currentUser?.avatar || '/assets/gambar1.jpg'} 
                alt={currentUser?.username} 
                className="w-7 h-7 rounded-full object-cover ring-2 ring-lime-500" 
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 hidden sm:inline-block max-w-[100px] truncate">
                {currentUser?.username || 'Nadia Candra'}
              </span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`} />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-navy-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-navy-800 p-3.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {/* User Info Header */}
                <div className="flex items-center gap-3 p-2.5 pb-3 border-b border-slate-100 dark:border-navy-800">
                  <img 
                    src={currentUser?.avatar || '/assets/gambar1.jpg'} 
                    alt={currentUser?.username} 
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-lime-500" 
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-xs text-slate-900 dark:text-white truncate">
                      {currentUser?.username || 'Nadia Candra'}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {currentUser?.email || 'nadia@sehatharian.id'}
                    </p>
                    <span className="inline-block text-[9px] font-semibold text-lime-700 dark:text-lime-400 bg-lime-100 dark:bg-lime-950/60 px-2 py-0.5 rounded-full mt-1">
                      {currentUser?.ageGroup === 'lansia' ? 'Lansia' : 'Dewasa'} &bull; {currentUser?.activityGroup === 'luar_rumah' ? 'Luar' : 'Dalam'}
                    </span>
                  </div>
                </div>

                {/* Menu items */}
                <div className="py-2 space-y-1">
                  {currentUser?.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setShowProfileMenu(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-bold text-lime-600 dark:text-lime-400 bg-lime-50 dark:bg-lime-950/40 hover:bg-lime-100 dark:hover:bg-lime-950/70 transition-colors"
                    >
                      <ShieldCheck className="w-4 h-4 text-lime-600 dark:text-lime-400" />
                      <span>Panel Administrator</span>
                    </Link>
                  )}

                  <Link
                    to="/profil"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    <User className="w-4 h-4 text-slate-500" />
                    <span>Pengaturan Profil</span>
                  </Link>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setShowLogoutModal(true);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Keluar dari Akun</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Quick Logout Button */}
          <button
            onClick={() => setShowLogoutModal(true)}
            title="Keluar dari Akun"
            className="p-2.5 rounded-full text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>

        </div>
      </div>

      {/* Logout Confirmation Modal */}
      <LogoutConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </header>
  );
};

export default Navbar;
