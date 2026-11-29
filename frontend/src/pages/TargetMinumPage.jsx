import React, { useState, useEffect } from 'react';
import { 
  Droplet, 
  Plus, 
  Minus, 
  Check, 
  Info,
  Clock,
  RotateCcw,
  Trash2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useHealthData } from '../context/HealthDataContext';
import { useNotification } from '../context/NotificationContext';

const TargetMinumPage = () => {
  const { 
    waterData, 
    saveWaterTarget, 
    logDrink, 
    removeDrinkLog,
    resetDailyWater,
    waterPercentage, 
    waterEvaluation 
  } = useHealthData();

  const { playSoundChime, addNotification } = useNotification();

  const [targetInput, setTargetInput] = useState(waterData?.targetMl || 2000);
  const [selectedCup, setSelectedCup] = useState(waterData?.cupSize || 200);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  useEffect(() => {
    if (waterData?.targetMl) {
      setTargetInput(waterData.targetMl);
    }
  }, [waterData?.targetMl]);

  const cupsRequired = Math.ceil((waterData?.targetMl || 2000) / selectedCup);

  const handleAdjustTarget = (delta) => {
    setTargetInput(prev => {
      const next = (Number(prev) || 2000) + delta;
      if (next < 100) return 100;
      if (next > 9999) return 9999;
      return next;
    });
  };

  const handleSaveTarget = () => {
    const finalVal = Math.max(100, Math.min(9999, Number(targetInput) || 2000));
    saveWaterTarget(finalVal, selectedCup);
    playSoundChime('success');
    addNotification({
      type: 'water',
      title: 'Target Hidrasi Disimpan',
      message: `Target ${finalVal.toLocaleString('id-ID')} ml (${cupsRequired} kali minum) berhasil disimpan.`
    });
  };

  const handleDrinkNow = () => {
    const logged = logDrink(selectedCup);
    playSoundChime('water');
    
    // Check if user just reached or passed 100% target
    const newConsumed = (waterData.consumedMl || 0) + selectedCup;
    if (newConsumed >= (waterData.targetMl || 2000) && (waterData.consumedMl || 0) < (waterData.targetMl || 2000)) {
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }

    addNotification({
      type: 'water',
      title: 'Catatan Minum Ditambahkan',
      message: `Hebat! Kamu baru saja minum ${selectedCup} ml air (${logged.timeCategory}).`
    });
  };

  const handleRemoveLog = (id) => {
    removeDrinkLog(id);
    addNotification({
      type: 'water',
      title: 'Catatan Minum Dihapus',
      message: 'Catatan minum telah dibatalkan.'
    });
  };

  const handleConfirmReset = () => {
    resetDailyWater();
    setShowConfirmReset(false);
    addNotification({
      type: 'water',
      title: 'Reset Harian',
      message: 'Total asupan cairan hari ini telah di-reset ke 0 ML.'
    });
  };

  // Glass liquid fill calculations
  const pct = Math.min(100, Math.max(0, waterPercentage));
  const waterHeight = (pct / 100) * 76; // 76px inner cavity height
  const waterLevelY = 114 - waterHeight;
  const waterRx = 22 + (pct / 100) * 6; // starts at 22 at bottom, expands to 28 at top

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
          
          {/* ========================================================
              TARGET CARD: Sama Persis Screenshot 2026-11-29 162627.png
             ======================================================== */}
          <div className="lg:col-span-4 bg-white dark:bg-navy-800/80 rounded-[32px] p-6 border border-slate-200/70 dark:border-navy-700 flex flex-col items-center justify-between text-center shadow-sm min-h-[350px]">
            
            {/* Header: TARGET */}
            <h3 className="font-gliker text-xl font-black text-[#15233c] dark:text-white tracking-wider">
              TARGET
            </h3>

            {/* Glass Graphic: Ilustrasi Gelas Air dengan Animasi Ketinggian Cairan */}
            <div className="relative w-36 h-44 my-1 flex items-center justify-center">
              <svg viewBox="0 0 120 150" className="w-full h-full drop-shadow-sm overflow-visible">
                <defs>
                  {/* Clip to inner glass cavity */}
                  <clipPath id="realisticGlassCavity">
                    <polygon points="32,22 88,22 81,114 39,114" />
                  </clipPath>
                  
                  {/* Gradient for realistic water body */}
                  <linearGradient id="realisticWaterGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#4a8ecb" />
                    <stop offset="25%" stopColor="#5d9ed9" />
                    <stop offset="70%" stopColor="#5697d3" />
                    <stop offset="100%" stopColor="#3d80be" />
                  </linearGradient>
                </defs>

                {/* Glass Body Outer Tint */}
                <path 
                  d="M 30 22 L 37 116 C 38 122, 42 125, 60 125 C 78 125, 82 122, 83 116 L 90 22 Z" 
                  fill="rgba(224, 242, 254, 0.45)" 
                  stroke="#1e293b" 
                  strokeWidth="1.6" 
                  strokeLinejoin="round" 
                />

                {/* Thick Solid Glass Base matching reference screenshot */}
                <path 
                  d="M 37 112 C 41 116, 50 118, 60 118 C 70 118, 79 116, 83 112 L 83 116 C 82 122, 78 125, 60 125 C 42 125, 38 122, 37 116 Z" 
                  fill="rgba(186, 230, 253, 0.6)" 
                  stroke="#1e293b" 
                  strokeWidth="1.2" 
                />
                <path 
                  d="M 38 114 C 42 118, 50 120, 60 120 C 70 120, 78 118, 82 114" 
                  fill="none" 
                  stroke="#1e293b" 
                  strokeWidth="1.2" 
                />

                {/* Animated Water Fill inside glass cavity */}
                <g clipPath="url(#realisticGlassCavity)">
                  {pct > 0 && (
                    <>
                      {/* Water liquid body */}
                      <rect 
                        x="25" 
                        y={waterLevelY} 
                        width="70" 
                        height={waterHeight + 10} 
                        fill="url(#realisticWaterGrad)"
                        className="transition-all duration-700 ease-out"
                      />
                      {/* Liquid base curve */}
                      <ellipse 
                        cx="60" 
                        cy="114" 
                        rx="22" 
                        ry="4" 
                        fill="#3a7cb9" 
                      />
                      {/* Top water surface meniscus */}
                      <ellipse 
                        cx="60" 
                        cy={waterLevelY} 
                        rx={waterRx} 
                        ry="5" 
                        fill="#6ea8de" 
                        stroke="#2c6ea9" 
                        strokeWidth="1.4"
                        className="transition-all duration-700 ease-out"
                      />
                    </>
                  )}
                </g>

                {/* Vertical Glass Reflection Highlights */}
                {/* Left highlight streak */}
                <path 
                  d="M 33 26 L 38 114 L 41 114 L 36 26 Z" 
                  fill="white" 
                  opacity="0.6" 
                />
                {/* Right highlight streak */}
                <path 
                  d="M 87 26 L 82 114 L 80 114 L 85 26 Z" 
                  fill="white" 
                  opacity="0.25" 
                />

                {/* Top Glass Rim Ellipse */}
                <ellipse 
                  cx="60" 
                  cy="22" 
                  rx="30" 
                  ry="6" 
                  fill="rgba(224, 242, 254, 0.3)" 
                  stroke="#1e293b" 
                  strokeWidth="1.6" 
                />
                <ellipse 
                  cx="60" 
                  cy="22" 
                  rx="28.5" 
                  ry="4.8" 
                  fill="none" 
                  stroke="rgba(255, 255, 255, 0.75)" 
                  strokeWidth="1" 
                />
              </svg>
            </div>

            {/* Stepper Control: -  0000  + persis referensi */}
            <div className="flex items-center justify-center gap-3 my-1 select-none">
              <button
                onClick={() => handleAdjustTarget(-100)}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-xl font-bold px-2 py-0.5 transition-transform active:scale-90 cursor-pointer"
                title="Kurangi Target 100 ml"
              >
                &minus;
              </button>

              <input
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={String(targetInput || 2000).padStart(4, '0')}
                onChange={(e) => {
                  const val = parseInt(e.target.value.replace(/\D/g, ''), 10);
                  setTargetInput(isNaN(val) ? 0 : val);
                }}
                className="w-16 text-center font-mono text-lg font-bold text-slate-700 dark:text-slate-200 bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none transition-colors"
                title="Klik untuk ketik manual"
              />

              <button
                onClick={() => handleAdjustTarget(100)}
                className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white text-xl font-bold px-2 py-0.5 transition-transform active:scale-90 cursor-pointer"
                title="Tambah Target 100 ml"
              >
                &#43;
              </button>
            </div>

            {/* Tombol Simpan Capsule Dark Navy persis referensi */}
            <button
              onClick={handleSaveTarget}
              className="w-32 py-2 px-6 rounded-full font-semibold text-xs tracking-wide bg-[#16243d] hover:bg-[#0f1a2d] text-white shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer mt-1"
            >
              Simpan
            </button>

          </div>

          {/* Right Column: Garis Ungu, Garis Abu-abu, Garis Biru */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* ========================================================
                GARIS UNGU: Pilih Ukuran Gelas / Botol (Tampilan Tetap)
               ======================================================== */}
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

            {/* ========================================================
                GARIS ABU-ABU: Jadwal Minum, Tombol + Minum, Riwayat
               ======================================================== */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <span>Jadwal Minum Harian ({cupsRequired} kali sehari):</span>
                </span>
                
                <button
                  onClick={handleDrinkNow}
                  className="px-4 py-1.5 rounded-full font-bold text-xs bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-sm flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Minum Sekarang (+{selectedCup} ml)</span>
                </button>
              </div>

              {/* Schedule slots / logs list with time, capacity, and pagi/siang/sore/malam note */}
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {waterData.logs && waterData.logs.length > 0 ? (
                  waterData.logs.map((log) => (
                    <div
                      key={log.id}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-navy-800/40 border border-slate-200/60 dark:border-navy-700 flex items-center justify-between group hover:border-sky-300 dark:hover:border-navy-600 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-950/60 px-2.5 py-1 rounded-xl">
                          {log.time}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-800 dark:text-slate-200 font-semibold">
                            {log.label || `${log.contextualDesc || 'Minum'} (${log.ml} ml)`}
                          </span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-navy-700 text-slate-600 dark:text-slate-300">
                            {log.timeCategory || 'Pagi'}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          Sudah Minum
                        </span>
                        <button
                          onClick={() => handleRemoveLog(log.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-all cursor-pointer"
                          title="Hapus catatan ini"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-800/30 border border-dashed border-slate-200 dark:border-navy-700 text-center text-xs text-slate-400">
                    Belum ada catatan minum hari ini (Total: 0 ml). <br />
                    Pilih ukuran gelas di atas lalu tekan tombol <strong className="text-lime-600 dark:text-lime-400">+ Minum Sekarang</strong> untuk mencatat!
                  </div>
                )}
              </div>
            </div>

            {/* ========================================================
                GARIS BIRU: Kalkulasi Otomatis, Pengingat/Pujian, Reset
               ======================================================== */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch pt-2">
              {/* Dark Navy Calculation Box */}
              <div className="sm:col-span-5 bg-gradient-to-br from-[#122e4d] to-[#0c1f36] text-white rounded-3xl p-5 flex flex-col justify-between shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-sky-300 uppercase tracking-wider font-semibold">
                    KALKULASI OTOMATIS
                  </span>
                  {waterData.consumedMl > 0 && (
                    <button
                      onClick={() => setShowConfirmReset(true)}
                      className="text-[10px] text-slate-400 hover:text-red-300 flex items-center gap-1 transition-colors cursor-pointer"
                      title="Reset ke 0 ml"
                    >
                      <RotateCcw className="w-2.5 h-2.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <div className="my-2">
                  <div className="font-gliker text-3xl font-black text-white">
                    {waterData.consumedMl} <span className="text-sm font-normal text-sky-200">ML / hari</span>
                  </div>
                  <div className="w-full bg-white/20 h-2.5 rounded-full mt-2.5 overflow-hidden">
                    <div 
                      className="bg-lime-400 h-full rounded-full transition-all duration-700 ease-out"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <span className="text-xs text-slate-300 font-medium">
                  {waterPercentage}% dari target {waterData.targetMl || 2000} ML
                </span>
              </div>

              {/* Evaluation Card: Catatan Pengingat jika belum terpenuhi / Catatan Pujian jika terpenuhi */}
              <div className="sm:col-span-7 bg-sky-50 dark:bg-navy-800/80 rounded-3xl p-5 border border-sky-100 dark:border-navy-700 flex flex-col justify-between shadow-sm">
                <div>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2 ${waterEvaluation.badgeClass}`}>
                    {waterEvaluation.status}
                  </span>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {waterEvaluation.message}
                  </p>
                </div>

                <div className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>Target air minum otomatis disinkronkan ke Evaluasi Mingguan Dashboard.</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Confirmation Modal to Reset Daily Water */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white dark:bg-navy-900 rounded-[32px] max-w-sm w-full p-6 shadow-2xl border border-slate-100 dark:border-navy-800 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 mx-auto flex items-center justify-center">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Reset Catatan Minum Hari Ini?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Total asupan cairan hari ini akan dikembalikan ke <strong>0 ML</strong> dan riwayat minum hari ini akan dibersihkan.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="flex-1 py-3 rounded-full text-xs font-semibold bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmReset}
                className="flex-1 py-3 rounded-full text-xs font-bold bg-red-500 hover:bg-red-600 text-white shadow-md cursor-pointer"
              >
                Ya, Reset ke 0 ML
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default TargetMinumPage;
