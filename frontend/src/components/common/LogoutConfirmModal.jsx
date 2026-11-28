import React, { useEffect } from 'react';
import { LogOut, X, AlertTriangle } from 'lucide-react';

const LogoutConfirmModal = ({ isOpen, onClose, onConfirm }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white dark:bg-navy-900 rounded-[32px] p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 dark:border-navy-800 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          title="Tutup"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Content */}
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-3xl bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 flex items-center justify-center shadow-lg shadow-red-500/10 mb-5 ring-8 ring-red-50 dark:ring-red-950/20">
            <LogOut className="w-8 h-8 -translate-x-0.5" />
          </div>

          <h3 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Keluar dari Akun?
          </h3>

          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
            Apakah Anda yakin ingin keluar dari akun <span className="font-semibold text-slate-700 dark:text-slate-200">SehatHarian</span>? Sesi Anda akan diakhiri dan Anda perlu login kembali untuk mengakses Dashboard.
          </p>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3.5 w-full">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 rounded-full font-bold text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-navy-800 dark:hover:bg-navy-700 dark:text-slate-200 transition-all active:scale-95"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="w-full py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white shadow-lg shadow-red-600/25 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <LogOut className="w-4 h-4" />
              <span>Ya, Keluar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogoutConfirmModal;
