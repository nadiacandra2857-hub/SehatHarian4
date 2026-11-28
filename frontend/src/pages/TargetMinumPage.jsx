import React, { useState } from 'react';
import { 
  Droplet, 
  Plus, 
  Minus, 
  Check, 
  AlertCircle, 
  Sparkles, 
  Info,
  Clock,
  RotateCcw
} from 'lucide-react';
import { useHealthData } from '../context/HealthDataContext';
import { useNotification } from '../context/NotificationContext';

const TargetMinumPage = () => {
  const { 
    waterData, 
    saveWaterTarget, 
    logDrink, 
    waterPercentage, 
    waterEvaluation 
  } = useHealthData();

  const { playSoundChime, addNotification } = useNotification();

  const [targetInput, setTargetInput] = useState(waterData.targetMl || 2000);
  const [selectedCup, setSelectedCup] = useState(waterData.cupSize || 200);
  const [showConfirmLock, setShowConfirmLock] = useState(false);

  const cupsRequired = Math.ceil((waterData.targetMl || 2000) / selectedCup);

  const handleAdjustTarget = (delta) => {
    if (waterData.isTargetLocked) return;
    setTargetInput(prev => {
      const next = prev + delta;
      if (next < 500) return 500;
      if (next > 5000) return 5000;
      return next;
    });
  };

  const confirmLockTarget = () => {
    saveWaterTarget(targetInput, selectedCup);
    setShowConfirmLock(false);
    playSoundChime('success');
    addNotification({
      type: 'water',
      title: 'Target Hidrasi Dikunci',
      message: `Target ${targetInput} ml (${cupsRequired} kali minum) berhasil ditetapkan untuk hari ini.`
    });
  };

  const handleDrinkNow = () => {
    logDrink(selectedCup);
    playSoundChime('water');
    addNotification({
      type: 'water',
      title: 'Catatan Minum Ditambahkan',
      message: `Hebat! Kamu baru saja minum ${selectedCup} ml air.`
    });
  };

  return (
    <div className="space-y-8 select-none">
      
      {/* 1. Top Banner Minum Air */}
      <div className="w-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/10">
        <img 
          src="/assets/JadwalTidur/BannerMinum.png" 
          alt="Banner Target Minum Air" 
          className="w-full h-auto object-cover block" 
        />
      </div>

      {/* 2. Main Content Card */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-6">
        
        {/* Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-navy-800">
          <div>
            <h2 className="font-gliker text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Droplet className="w-7 h-7 text-sky-500 fill-sky-500" />
              <span>Target & Jadwal Hidrasi Harian</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Pantau asupan cairan harian untuk menjaga metabolisme tubuh tetap optimal.
            </p>
          </div>

          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 w-fit">
            Standar Dewasa: ~2.000 ml / hari
          </span>
        </div>

        {/* Target Air Input & Drinking Schedule Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Target Glass Card matching mockup */}
          <div className="lg:col-span-4 bg-slate-50 dark:bg-navy-800/60 rounded-3xl p-6 border border-slate-200/60 dark:border-navy-700 flex flex-col items-center text-center shadow-sm">
            <span className="font-gliker text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              TARGET
            </span>

            {/* Glass Graphic with animated water level */}
            <div className="relative w-28 h-36 my-2 flex items-center justify-center">
              <svg viewBox="0 0 100 130" className="w-full h-full drop-shadow">
                <polygon points="15,10 85,10 75,120 25,120" fill="none" stroke="#0284c7" strokeWidth="4" />
                <polygon 
                  points="20,40 80,40 73,115 27,115" 
                  fill="#38bdf8" 
                  opacity="0.8" 
                />
                <line x1="28" y1="50" x2="72" y2="50" stroke="white" strokeWidth="2" strokeDasharray="4 2" />
              </svg>
              <span className="absolute font-mono font-bold text-sm text-slate-900 dark:text-white bg-white/90 dark:bg-navy-900/90 px-2 py-0.5 rounded-md shadow-sm border border-slate-200 dark:border-navy-700">
                {waterData.isTargetLocked ? `${waterData.targetMl} ML` : `${targetInput} ML`}
              </span>
            </div>

            {/* Stepper `-` and `+` (adjust by 100 ml) */}
            {!waterData.isTargetLocked ? (
              <div className="w-full space-y-3 mt-3">
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleAdjustTarget(-100)}
                    className="w-10 h-10 rounded-full bg-slate-200 dark:bg-navy-700 hover:bg-slate-300 text-slate-800 dark:text-white flex items-center justify-center font-black transition-colors"
                    title="Kurangi 100 ml"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-xl font-black text-slate-900 dark:text-white min-w-[90px]">
                    {targetInput} ml
                  </span>
                  <button
                    onClick={() => handleAdjustTarget(100)}
                    className="w-10 h-10 rounded-full bg-slate-200 dark:bg-navy-700 hover:bg-slate-300 text-slate-800 dark:text-white flex items-center justify-center font-black transition-colors"
                    title="Tambah 100 ml"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => setShowConfirmLock(true)}
                  className="w-full py-3 rounded-full font-bold text-xs bg-[#0f2d4e] hover:bg-[#0a1e34] text-white shadow-md transition-all uppercase tracking-wider"
                >
                  SIMPAN
                </button>
              </div>
            ) : (
              <div className="mt-3 space-y-2 text-center w-full">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                  Target Terkunci Hari Ini
                </span>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Target {waterData.targetMl} ml per hari untuk menjaga kedisiplinan minum.
                </p>
              </div>
            )}
          </div>

          {/* Right Cup Size Selection, Drinking Schedule & Notes */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Cup size buttons */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Pilih Ukuran Gelas / Botol Minummu:
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {[150, 200, 250, 330, 500, 600].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedCup(size)}
                    className={`py-2 rounded-2xl text-xs font-bold transition-all border ${
                      selectedCup === size
                        ? 'bg-sky-500 text-white border-sky-500 shadow-md scale-105'
                        : 'bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-navy-700 hover:bg-slate-200'
                    }`}
                  >
                    {size} ml
                  </button>
                ))}
              </div>
            </div>

            {/* Drinking Schedule & Action */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span>Jadwal Minum Harian ({cupsRequired} kali sehari):</span>
                </span>
                <button
                  onClick={handleDrinkNow}
                  className="px-4 py-1.5 rounded-full font-bold text-xs bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-sm flex items-center gap-1.5 transition-transform active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Minum Sekarang (+{selectedCup} ml)</span>
                </button>
              </div>

              {/* Schedule slots / logs */}
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {waterData.logs && waterData.logs.length > 0 ? (
                  waterData.logs.slice(0, 6).map((log, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-800/40 border border-slate-200/60 dark:border-navy-700 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-950/60 px-2.5 py-1 rounded-xl">
                          {log.time}
                        </span>
                        <span className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                          {log.label} ({log.ml} ml)
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <Check className="w-3.5 h-3.5" />
                        Sudah Minum
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 py-3 text-center">Belum ada catatan minum hari ini.</p>
                )}
              </div>
            </div>

            {/* Automatic Calculation & Catatan Card */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch pt-2">
              <div className="sm:col-span-5 bg-gradient-to-br from-[#122e4d] to-[#0c1f36] text-white rounded-3xl p-5 flex flex-col justify-between shadow-lg">
                <span className="text-[10px] font-mono text-sky-300 uppercase tracking-wider">
                  Kalkulasi Otomatis
                </span>
                <div className="my-2">
                  <div className="font-gliker text-3xl font-black text-white">
                    {waterData.consumedMl} <span className="text-sm font-normal text-sky-200">ML / hari</span>
                  </div>
                  <div className="w-full bg-white/20 h-2.5 rounded-full mt-2.5 overflow-hidden">
                    <div 
                      className="bg-lime-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, waterPercentage)}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs text-slate-300">
                  {waterPercentage}% dari target {waterData.targetMl} ML
                </span>
              </div>

              <div className="sm:col-span-7 bg-sky-50 dark:bg-navy-800/80 rounded-3xl p-5 border border-sky-100 dark:border-navy-700 flex flex-col justify-between">
                <div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2 ${waterEvaluation.badgeClass}`}>
                    {waterEvaluation.status}
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {waterEvaluation.message}
                  </p>
                </div>
                <div className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" />
                  <span>Target air minum otomatis disinkronkan ke Evaluasi Mingguan Dashboard.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Confirmation Modal to Lock Target */}
      {showConfirmLock && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-navy-900 rounded-[32px] max-w-sm w-full p-6 shadow-2xl border border-slate-100 dark:border-navy-800 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Kunci Target Air Minum?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Setelah disimpan, target <strong>{targetInput} ML</strong> tidak dapat diubah lagi untuk hari ini agar kedisiplinan minum tetap terjaga.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowConfirmLock(false)}
                className="flex-1 py-3 rounded-full text-xs font-semibold bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
              >
                Batal
              </button>
              <button
                onClick={confirmLockTarget}
                className="flex-1 py-3 rounded-full text-xs font-bold bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-md"
              >
                Ya, Simpan Target
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default TargetMinumPage;
