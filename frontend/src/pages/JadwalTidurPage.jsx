import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Volume2, 
  Check, 
  Plus, 
  Minus, 
  Clock, 
  Droplet, 
  Sparkles, 
  AlertCircle,
  Sun,
  Moon,
  Info
} from 'lucide-react';
import { useHealthData } from '../context/HealthDataContext';
import { useNotification } from '../context/NotificationContext';
import { RINGTONE_OPTIONS } from '../services/api';
import AnalogClockPicker from '../components/common/AnalogClockPicker';

const JadwalTidurPage = () => {
  const { 
    sleepSchedule, 
    setSleepSchedule, 
    totalSleepHours, 
    sleepImpact,
    waterData,
    saveWaterTarget,
    logDrink,
    waterPercentage,
    waterEvaluation
  } = useHealthData();

  const { playSoundChime, addNotification } = useNotification();

  // Real-time clock for the interactive card
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activePicker, setActivePicker] = useState(null); // 'wake' | 'sleep' | null
  const [targetInput, setTargetInput] = useState(waterData.targetMl);
  const [selectedCup, setSelectedCup] = useState(waterData.cupSize || 200);
  const [showConfirmLock, setShowConfirmLock] = useState(false);

  // Update live clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentHour = currentTime.getHours();
  const isDaytime = currentHour >= 6 && currentHour < 18;

  // Format digital clock HH:mm:ss
  const liveTimeString = currentTime.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });

  // Calculate if wake / sleep reminder is within 5 minutes per docx
  const checkReminderStatus = () => {
    const [wH, wM] = sleepSchedule.wakeTime.split(':').map(Number);
    const [sH, sM] = sleepSchedule.sleepTime.split(':').map(Number);

    const nowMinutes = currentHour * 60 + currentTime.getMinutes();
    const wakeMinutes = wH * 60 + wM;
    const sleepMinutes = sH * 60 + sM;

    const diffWake = Math.abs(wakeMinutes - nowMinutes);
    const diffSleep = Math.abs(sleepMinutes - nowMinutes);

    if (diffWake <= 5) {
      return { type: 'wake', label: 'Waktu Bangun' };
    }
    if (diffSleep <= 5) {
      return { type: 'sleep', label: 'Waktu Tidur' };
    }
    return { type: 'normal', label: 'Jam Saat Ini' };
  };

  const reminderStatus = checkReminderStatus();

  // Test ringtone playback
  const previewRingtone = (ringtoneId) => {
    const found = RINGTONE_OPTIONS.find(r => r.id === ringtoneId);
    if (found) {
      playSoundChime('alarm', found.freq);
    }
  };

  // Water calculations
  const cupsRequired = Math.ceil(waterData.targetMl / selectedCup);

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
    addNotification({
      type: 'water',
      title: 'Target Hidrasi Dikunci',
      message: `Target ${targetInput} ml (${cupsRequired} kali minum) berhasil ditetapkan untuk hari ini.`
    });
  };

  return (
    <div className="space-y-8 select-none">
      
      {/* 1. Top Banner Jadwal Tidur */}
      <div className="w-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/10">
        <img 
          src="/assets/JadwalTidur/BannerTidur.png" 
          alt="Banner Jadwal Tidur" 
          className="w-full h-auto object-cover block" 
        />
      </div>

      {/* 2. Sleep Schedule Section (Live Card on Left, 3 Yellow/Orange Cards on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Live Real-Time Clock Card matching Elemen1/Elemen2 */}
        <div className={`lg:col-span-4 rounded-[36px] p-8 flex flex-col justify-between items-center text-center shadow-xl border relative overflow-hidden transition-all duration-700 ${
          isDaytime
            ? 'bg-gradient-to-b from-[#86efac] via-[#a7f3d0] to-[#6ee7b7] text-slate-900 border-emerald-300'
            : 'bg-gradient-to-b from-[#0f2137] via-[#163354] to-[#0c1a2c] text-white border-blue-900'
        }`}>
          <div>
            <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-2 ${
              isDaytime ? 'bg-slate-900/10 text-slate-900' : 'bg-white/10 text-lime-400'
            }`}>
              {reminderStatus.label}
            </span>

            <div className="font-mono text-5xl font-black tracking-tight my-2">
              {liveTimeString}
            </div>

            <p className="text-xs opacity-80">
              {isDaytime ? 'Sinar matahari aktif & metabolisme optimal' : 'Waktu relaksasi tubuh & pemulihan energi'}
            </p>
          </div>

          {/* Smiling Sun (Day) or Moon (Night) illustration */}
          <div className="my-6">
            <img 
              src={isDaytime ? '/assets/JadwalTidur/Elemen2.png' : '/assets/JadwalTidur/Elemen1.png'} 
              alt={isDaytime ? 'Matahari Pagi' : 'Bulan Malam'} 
              className="w-40 h-40 object-contain drop-shadow-xl animate-pulse" 
            />
          </div>

          <div className="text-xs font-medium opacity-90">
            {isDaytime ? 'Pagi - Siang: Desain Hijau Mint' : 'Malam: Desain Biru Malam'}
          </div>
        </div>

        {/* Right Yellow/Orange Container with 3 Cards */}
        <div className="lg:col-span-8 bg-[#f59e0b] dark:bg-[#b45309] rounded-[36px] p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-amber-300/60 dark:border-amber-700">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
            
            {/* Card 1: Jadwal Bangun */}
            <div className="bg-[#fef08a] dark:bg-[#78350f] rounded-3xl p-5 flex flex-col justify-between text-slate-900 dark:text-amber-100 shadow-md">
              <div>
                <p className="text-xs font-semibold">Jadwal Bangun</p>
                <div className="font-gliker text-4xl font-black text-slate-950 dark:text-white my-2">
                  {sleepSchedule.wakeTime}
                </div>
              </div>

              <div className="pt-3 border-t border-amber-300 dark:border-amber-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActivePicker('wake')}
                  className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#a0522d] text-white hover:bg-[#8b4513] transition-all uppercase tracking-wider"
                >
                  ATUR
                </button>
                <button
                  onClick={() => previewRingtone(sleepSchedule.wakeRingtone)}
                  className="p-2 rounded-full bg-white/60 dark:bg-black/20 hover:bg-white text-slate-800 dark:text-white transition-all"
                  title="Dengar Contoh Nada Alarm Bangun"
                >
                  <Bell className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card 2: Jadwal Tidur */}
            <div className="bg-[#bae6fd] dark:bg-[#0c4a6e] rounded-3xl p-5 flex flex-col justify-between text-slate-900 dark:text-sky-100 shadow-md">
              <div>
                <p className="text-xs font-semibold">Jadwal Tidur</p>
                <div className="font-gliker text-4xl font-black text-slate-950 dark:text-white my-2">
                  {sleepSchedule.sleepTime}
                </div>
              </div>

              <div className="pt-3 border-t border-sky-300 dark:border-sky-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActivePicker('sleep')}
                  className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#0f2d4e] text-white hover:bg-[#0a1e34] transition-all uppercase tracking-wider"
                >
                  ATUR
                </button>
                <button
                  onClick={() => previewRingtone(sleepSchedule.sleepRingtone)}
                  className="p-2 rounded-full bg-white/60 dark:bg-black/20 hover:bg-white text-slate-800 dark:text-white transition-all"
                  title="Dengar Contoh Nada Alarm Tidur"
                >
                  <Bell className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card 3: Total Tidur & Dampak */}
            <div className="bg-[#86efac] dark:bg-[#064e3b] rounded-3xl p-5 flex flex-col justify-between text-slate-900 dark:text-emerald-100 shadow-md">
              <div>
                <p className="text-xs font-semibold">Total Tidur</p>
                <div className="font-gliker text-4xl font-black text-slate-950 dark:text-white my-2">
                  {totalSleepHours} <span className="text-xl">Jam</span>
                </div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${sleepImpact.color}`}>
                  {sleepImpact.status}
                </span>
              </div>

              <div className="text-[10px] text-slate-700 dark:text-emerald-200/90 pt-2 border-t border-emerald-300 dark:border-emerald-800 leading-tight">
                Standar minimal: ≥5 jam per malam
              </div>
            </div>

          </div>

          {/* Penjelasan Dampak Kesehatan Sesuai PRD */}
          <div className="mt-5 bg-white/20 dark:bg-black/20 rounded-2xl p-4 text-xs text-white leading-relaxed">
            <strong>Dampak Durasi Tidur: </strong>
            <span>{sleepImpact.impact}</span>
          </div>
        </div>

      </div>

      {/* 3. Water Hydration Section matching JadwalTidur1.png */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-6">
        
        {/* Banner Minum Air */}
        <div className="w-full rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-md border border-slate-200/60 dark:border-white/10">
          <img 
            src="/assets/JadwalTidur/BannerMinum.png" 
            alt="Banner Minum Air" 
            className="w-full h-auto object-cover block" 
          />
        </div>

        {/* Target Air Input & Drinking Schedule Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Target Glass Card matching mockup */}
          <div className="lg:col-span-4 bg-slate-50 dark:bg-navy-800/60 rounded-3xl p-6 border border-slate-200/60 dark:border-navy-700 flex flex-col items-center text-center">
            <span className="font-gliker text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider mb-3">
              TARGET
            </span>

            {/* Glass Graphic */}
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
              <span className="absolute font-mono font-bold text-sm text-slate-900 dark:text-white bg-white/80 dark:bg-navy-900/80 px-2 py-0.5 rounded-md shadow-sm">
                {waterData.isTargetLocked ? `${waterData.targetMl} ML` : '---- ML'}
              </span>
            </div>

            {/* Stepper `-` and `+` (adjust by 100 ml) */}
            {!waterData.isTargetLocked ? (
              <div className="w-full space-y-3 mt-3">
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleAdjustTarget(-100)}
                    className="w-10 h-10 rounded-full bg-slate-200 dark:bg-navy-700 hover:bg-slate-300 text-slate-800 dark:text-white flex items-center justify-center font-black"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-xl font-black text-slate-900 dark:text-white min-w-[90px]">
                    {targetInput} ml
                  </span>
                  <button
                    onClick={() => handleAdjustTarget(100)}
                    className="w-10 h-10 rounded-full bg-slate-200 dark:bg-navy-700 hover:bg-slate-300 text-slate-800 dark:text-white flex items-center justify-center font-black"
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
              <div className="mt-3 space-y-2 text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                  Target Terkunci Hari Ini
                </span>
                <p className="text-[11px] text-slate-500">
                  Target harian tidak dapat diubah setelah disimpan untuk menjaga kedisiplinan.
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

            {/* Automatic Drinking Schedule timeline */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Jadwal Minum Harian ({cupsRequired} kali sehari):
                </span>
                <button
                  onClick={() => logDrink(selectedCup)}
                  className="px-4 py-1.5 rounded-full font-bold text-xs bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-sm flex items-center gap-1.5 transition-transform active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Minum Sekarang (+{selectedCup} ml)</span>
                </button>
              </div>

              {/* Schedule slots */}
              <div className="space-y-2">
                {waterData.logs.slice(0, 5).map((log, i) => (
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
                ))}
              </div>
            </div>

            {/* Automatic Calculation & Catatan Card */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch pt-2">
              <div className="sm:col-span-5 bg-gradient-to-br from-[#122e4d] to-[#0c1f36] text-white rounded-3xl p-5 flex flex-col justify-between shadow-lg">
                <span className="text-[10px] font-mono text-sky-300 uppercase">
                  Kalkulasi Otomatis
                </span>
                <div className="my-2">
                  <div className="font-gliker text-3xl font-black text-white">
                    {waterData.consumedMl} <span className="text-sm font-normal text-sky-200">ML / hari</span>
                  </div>
                  <div className="w-full bg-white/20 h-2 rounded-full mt-2 overflow-hidden">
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
                <div className="text-[10px] text-slate-400 mt-2">
                  Target air minum otomatis diteruskan ke Evaluasi per-Minggu.
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Confirmation Modal to Lock Target per docx */}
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

      {/* Analog Clock Picker Modal */}
      {activePicker && (
        <AnalogClockPicker
          initialTime={activePicker === 'wake' ? sleepSchedule.wakeTime : sleepSchedule.sleepTime}
          title={activePicker === 'wake' ? 'Setel Jadwal Bangun' : 'Setel Jadwal Tidur'}
          onSave={(newTime) => {
            if (activePicker === 'wake') {
              setSleepSchedule(prev => ({ ...prev, wakeTime: newTime }));
            } else {
              setSleepSchedule(prev => ({ ...prev, sleepTime: newTime }));
            }
            setActivePicker(null);
          }}
          onClose={() => setActivePicker(null)}
        />
      )}

    </div>
  );
};

export default JadwalTidurPage;
