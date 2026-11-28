import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bell, 
  Volume2, 
  Check, 
  Clock, 
  Droplet, 
  Sparkles, 
  AlertCircle,
  Sun, 
  Moon, 
  Info, 
  ArrowRight,
  Calendar,
  ChevronRight,
  TrendingUp,
  CheckCircle2,
  Smile,
  Meh,
  Frown,
  Star,
  Coffee,
  Activity,
  ShieldCheck,
  Wind,
  Footprints,
  Lightbulb,
  Heart,
  Plus,
  PauseCircle,
  PlayCircle,
  Sliders,
  BedDouble,
  BarChart2,
  HelpCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  Cell
} from 'recharts';

import { useHealthData } from '../context/HealthDataContext';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { RINGTONE_OPTIONS } from '../services/api';
import AnalogClockPicker from '../components/common/AnalogClockPicker';
import { SLEEP_TIPS_DATA, getTipsForUser } from '../data/sleepTipsData';

const JadwalTidurPage = () => {
  const { 
    sleepSchedule, 
    setSleepSchedule, 
    totalSleepHours, 
    sleepImpact,
    logDailySleep,
    toggleHolidayMode,
    updateRecurringSchedule,
    sleepDebt,
    computeSleepDuration,
    weeklySleepChartData
  } = useHealthData();

  const { currentUser } = useAuth();
  const { playSoundChime, addNotification } = useNotification();

  // Real-time clock for the interactive card
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activePicker, setActivePicker] = useState(null); // 'wake' | 'sleep' | null

  // Update live clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentHour = currentTime.getHours();
  // Waktu pagi sampai siang: 06:00 - 14:59 (jam 6 pagi s/d jam 2 siang)
  // Waktu sore sampai malam: 15:00 - 05:59 (jam 3 sore s/d jam 5 pagi)
  const isPagiSiang = currentHour >= 6 && currentHour < 15;
  const isDaytime = isPagiSiang;

  // Pratinjau mode Pagi/Siang vs Sore/Malam (klik kartu untuk beralih mode)
  const [previewTimeMode, setPreviewTimeMode] = useState(null); // null = otomatis, 'day' = pagi/siang, 'night' = sore/malam
  const effectiveIsPagiSiang = previewTimeMode !== null ? previewTimeMode === 'day' : isPagiSiang;

  // Format jam digital HH : mm (spasi di samping titik dua persis sesuai referensi)
  const hoursStr = String(currentTime.getHours()).padStart(2, '0');
  const minutesStr = String(currentTime.getMinutes()).padStart(2, '0');
  const displayTimeString = `${hoursStr} : ${minutesStr}`;

  // Format digital clock HH:mm
  const liveTimeString = currentTime.toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });

  // Calculate if wake / sleep reminder is within 5 minutes per docx
  const checkReminderStatus = () => {
    if (sleepSchedule.isHolidayMode) {
      return { type: 'holiday', label: 'Mode Libur (Dijeda)' };
    }

    const [wH, wM] = (sleepSchedule.wakeTime || '06:00').split(':').map(Number);
    const [sH, sM] = (sleepSchedule.sleepTime || '22:00').split(':').map(Number);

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

  // ----------------------------------------------------
  // FEATURE 4: Jadwal Berulang per Hari State
  // ----------------------------------------------------
  const [recurringTab, setRecurringTab] = useState(sleepSchedule.recurringMode || 'preset'); // 'preset' | 'custom'
  const [recurringPresetState, setRecurringPresetState] = useState(
    sleepSchedule.recurringPreset || {
      weekdays: { active: true, sleepTime: '22:00', wakeTime: '06:00', label: 'Senin - Jumat' },
      weekends: { active: true, sleepTime: '23:00', wakeTime: '07:00', label: 'Sabtu - Minggu' },
    }
  );
  const [recurringCustomState, setRecurringCustomState] = useState(
    sleepSchedule.recurringCustom || {
      'Senin': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Selasa': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Rabu': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Kamis': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Jumat': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Sabtu': { active: true, sleepTime: '23:00', wakeTime: '07:00' },
      'Minggu': { active: true, sleepTime: '23:00', wakeTime: '07:00' },
    }
  );

  const handleSaveRecurring = () => {
    updateRecurringSchedule({
      recurringMode: recurringTab,
      recurringPreset: recurringPresetState,
      recurringCustom: recurringCustomState
    });
    addNotification({
      title: 'Jadwal Berulang Diperbarui',
      message: 'Jadwal tidur dan bangun otomatis disesuaikan untuk hari-hari aktif Anda.',
      type: 'success'
    });
  };

  // ----------------------------------------------------
  // FEATURE 5 & 9: Form Pencatatan Tidur Harian (Rating & Catatan)
  // ----------------------------------------------------
  const todayDateStr = new Date().toISOString().split('T')[0];
  const [logForm, setLogForm] = useState({
    date: todayDateStr,
    sleepTime: sleepSchedule.sleepTime || '22:30',
    wakeTime: sleepSchedule.wakeTime || '06:30',
    rating: 5,
    mood: 'segar', // 'segar' | 'biasa' | 'lelah'
    note: ''
  });

  const formDuration = computeSleepDuration(logForm.sleepTime, logForm.wakeTime);
  const formStatus = formDuration >= 5 ? 'Cukup' : 'Kurang';

  const quickNotesOptions = [
    '☕ Kopi Sore/Malam',
    '💻 Lembur Tugas',
    '📱 Main Gadget Larut',
    '🏃 Olahraga Malam',
    '🧘 Meditasi / Teh',
    '😴 Tidur Siang Lama',
    '🤒 Kurang Enak Badan',
    '🌧️ Hujan & Udara Sejuk'
  ];

  const handleAddQuickNote = (chipText) => {
    setLogForm(prev => {
      const cleanChip = chipText.replace(/^[^\s]+\s*/, '');
      if (prev.note.includes(cleanChip)) return prev;
      const separator = prev.note.trim() ? ', ' : '';
      return { ...prev, note: prev.note + separator + cleanChip };
    });
  };

  const handleSubmitSleepLog = (e) => {
    e.preventDefault();
    logDailySleep({
      date: logForm.date,
      sleepTime: logForm.sleepTime,
      wakeTime: logForm.wakeTime,
      rating: logForm.rating,
      mood: logForm.mood,
      note: logForm.note
    });

    addNotification({
      title: 'Catatan Tidur Disimpan!',
      message: `Tidur ${formDuration} jam (${formStatus}) berhasil dicatat ke riwayat mingguan.`,
      type: 'success'
    });
  };

  // ----------------------------------------------------
  // FEATURE 7: Tips Tidur Sesuai Profil
  // ----------------------------------------------------
  const userAge = currentUser?.ageGroup || 'dewasa';
  const userActivity = currentUser?.activityGroup || 'luar_rumah';
  const [tipsFilter, setTipsFilter] = useState('profile'); // 'profile' | 'all' | 'dewasa' | 'lansia'

  const filteredTips = React.useMemo(() => {
    if (tipsFilter === 'profile') {
      return getTipsForUser(userAge, userActivity);
    }
    if (tipsFilter === 'all') {
      return SLEEP_TIPS_DATA;
    }
    if (tipsFilter === 'dewasa') {
      return SLEEP_TIPS_DATA.filter(t => t.ageGroup === 'dewasa' || t.ageGroup === 'all');
    }
    if (tipsFilter === 'lansia') {
      return SLEEP_TIPS_DATA.filter(t => t.ageGroup === 'lansia' || t.ageGroup === 'all');
    }
    return SLEEP_TIPS_DATA;
  }, [tipsFilter, userAge, userActivity]);

  const [expandedTipId, setExpandedTipId] = useState(null);

  const toggleExpandTip = (id) => {
    setExpandedTipId(prev => prev === id ? null : id);
  };

  // Custom Tooltip for Recharts Bar Chart
  const CustomSleepTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-[#0b1626] border border-white/20 rounded-2xl p-3 text-xs text-white shadow-xl min-w-[160px]">
          <div className="font-bold text-sm text-lime-400 mb-1">{data.day} ({data.date})</div>
          <div className="text-slate-300">Jam: <span className="text-white font-mono">{data.sleepTime || '-'} → {data.wakeTime || '-'}</span></div>
          <div className="text-slate-300 mt-1">Durasi: <span className="text-white font-bold">{data.durasi} Jam</span></div>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="text-slate-300">Status:</span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              data.durasi >= 5 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {data.durasi >= 5 ? 'Cukup (≥5 Jam)' : 'Kurang (<5 Jam)'}
            </span>
          </div>
          {data.mood && (
            <div className="mt-1.5 pt-1.5 border-t border-white/10 text-slate-300 flex items-center gap-1">
              <span>Mood:</span>
              <span className="font-medium text-white capitalize">{data.mood}</span>
              {data.rating && <span className="text-yellow-400 ml-1">({data.rating}★)</span>}
            </div>
          )}
          {data.note && (
            <div className="mt-1 text-[11px] text-slate-400 italic">
              "{data.note}"
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 select-none">
      
      {/* 1. Top Banner Jadwal Tidur (Clean image, no design overwrite) */}
      <div className="w-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/10">
        <img 
          src="/assets/JadwalTidur/BannerTidur.png" 
          alt="Banner Jadwal Tidur" 
          className="w-full h-auto object-cover block" 
        />
      </div>

      {/* FEATURE 8: Banner Notifikasi Jika Mode Libur Aktif */}
      {sleepSchedule.isHolidayMode && (
        <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-amber-600/20 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-400 dark:border-amber-600 rounded-[24px] p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm animate-pulse">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
              <PauseCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                🌴 Mode Libur Sedang Aktif
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Semua alarm dan pengingat tidur dijeda sementara tanpa menghapus konfigurasi jadwal Anda.
              </p>
            </div>
          </div>
          <button
            onClick={toggleHolidayMode}
            className="px-5 py-2 rounded-full text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white transition-all shadow active:scale-95 whitespace-nowrap"
          >
            Aktifkan Kembali Jadwal
          </button>
        </div>
      )}

      {/* 2. Sleep Schedule Section (Jam Saat Ini on Left, Jadwal Berulang per Hari on Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Tampilan Jam Saat Ini Sesuai Referensi (Sore-Malam & Pagi-Siang) */}
        <div 
          onClick={() => setPreviewTimeMode(prev => prev === null ? (effectiveIsPagiSiang ? 'night' : 'day') : (prev === 'day' ? 'night' : null))}
          title="Klik kartu ini untuk beralih pratinjau mode Pagi/Siang dan Sore/Malam"
          className={`lg:col-span-4 rounded-[40px] sm:rounded-[44px] flex flex-col justify-between items-center text-center shadow-xl relative overflow-hidden transition-all duration-700 cursor-pointer select-none min-h-[380px] sm:min-h-[420px] ${
            effectiveIsPagiSiang
              ? 'bg-gradient-to-b from-[#82f53d] via-[#8ef648] to-[#76ec32] border border-lime-400/40'
              : 'bg-gradient-to-b from-[#182744] via-[#1f3052] to-[#15223a] border border-slate-700/50'
          }`}
        >
          {/* Top Header: Waktu Tidur & Digital Time (HH : mm) */}
          <div className="pt-8 sm:pt-10 px-6">
            <span className={`block text-sm sm:text-base font-normal tracking-wide ${
              effectiveIsPagiSiang ? 'text-[#365314]' : 'text-slate-100'
            }`}>
              Waktu Tidur
            </span>

            <div className={`mt-2 font-sans text-5xl sm:text-6xl font-black tracking-tight ${
              effectiveIsPagiSiang ? 'text-[#446312]' : 'text-white'
            }`}>
              {displayTimeString}
            </div>
          </div>

          {/* Bottom Illustration (Nestled at the bottom border) */}
          <div className="w-full flex justify-center pb-5 sm:pb-6 px-6">
            <img 
              src={effectiveIsPagiSiang ? '/assets/JadwalTidur/Elemen1.png' : '/assets/JadwalTidur/Elemen2.png'} 
              alt={effectiveIsPagiSiang ? 'Ilustrasi Pagi Hari' : 'Ilustrasi Malam Hari'} 
              className="w-52 sm:w-60 h-auto max-h-56 object-contain drop-shadow-md transition-all duration-500" 
            />
          </div>
        </div>

        {/* Right: Kotak pada samping jam saat ini -> JADWAL BERULANG PER HARI (Card Kuning) */}
        <div className="lg:col-span-8 bg-[#fef08a] dark:bg-[#78350f]/80 rounded-[36px] p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-amber-300/80 dark:border-amber-700/60 text-slate-950 dark:text-amber-50 transition-all">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-300/80 dark:bg-amber-900/60 text-amber-950 dark:text-amber-200 mb-1.5 shadow-sm">
                  <Sliders className="w-3.5 h-3.5" />
                  Fitur Jadwal Berulang
                </span>
                <h3 className="font-gliker text-2xl font-black text-slate-950 dark:text-white tracking-tight">
                  Jadwal Berulang per Hari
                </h3>
                <p className="text-xs text-slate-700 dark:text-amber-200/80 mt-0.5">
                  Atur waktu tidur dan bangun otomatis per hari aktif agar tidak perlu mengatur ulang setiap hari.
                </p>
              </div>

              {/* Mode Libur & Tabs */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={toggleHolidayMode}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-xs ${
                    sleepSchedule.isHolidayMode
                      ? 'bg-amber-600 text-white shadow'
                      : 'bg-white/80 hover:bg-white text-slate-800 dark:bg-navy-800 dark:text-amber-100 border border-amber-300/50'
                  }`}
                  title="Nyalakan/matikan mode libur untuk menjeda alarm sementara"
                >
                  {sleepSchedule.isHolidayMode ? (
                    <PlayCircle className="w-3.5 h-3.5 text-white" />
                  ) : (
                    <PauseCircle className="w-3.5 h-3.5 text-slate-700 dark:text-amber-200" />
                  )}
                  <span>{sleepSchedule.isHolidayMode ? 'Mode Libur: AKTIF' : 'Mode Libur'}</span>
                </button>

                {/* Mode Switch Tabs: Preset vs Kustom */}
                <div className="flex items-center bg-amber-200/60 dark:bg-black/30 p-1 rounded-2xl w-fit">
                  <button
                    type="button"
                    onClick={() => setRecurringTab('preset')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      recurringTab === 'preset'
                        ? 'bg-white dark:bg-navy-800 text-slate-950 dark:text-white shadow-sm'
                        : 'text-slate-700 dark:text-amber-200/80 hover:text-slate-950'
                    }`}
                  >
                    Preset
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecurringTab('custom')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      recurringTab === 'custom'
                        ? 'bg-white dark:bg-navy-800 text-slate-950 dark:text-white shadow-sm'
                        : 'text-slate-700 dark:text-amber-200/80 hover:text-slate-950'
                    }`}
                  >
                    Kustom
                  </button>
                </div>
              </div>
            </div>

            {/* Content: Preset Mode */}
            {recurringTab === 'preset' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Hari Kerja (Senin - Jumat) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/70 dark:bg-black/25 border border-amber-300/60 dark:border-amber-700/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-950 dark:text-white">Hari Kerja (Senin – Jumat)</h4>
                      <p className="text-[11px] text-slate-600 dark:text-amber-200/70">Rutinitas kerja dan aktivitas harian</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={recurringPresetState.weekdays.active}
                        onChange={(e) => setRecurringPresetState(prev => ({
                          ...prev,
                          weekdays: { ...prev.weekdays, active: e.target.checked }
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-navy-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#a0522d]"></div>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-amber-200 mb-1">
                        Jam Tidur
                      </label>
                      <input
                        type="time"
                        value={recurringPresetState.weekdays.sleepTime}
                        disabled={!recurringPresetState.weekdays.active}
                        onChange={(e) => setRecurringPresetState(prev => ({
                          ...prev,
                          weekdays: { ...prev.weekdays, sleepTime: e.target.value }
                        }))}
                        className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-navy-900 border border-amber-300/70 dark:border-amber-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#a0522d] disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-amber-200 mb-1">
                        Jam Bangun
                      </label>
                      <input
                        type="time"
                        value={recurringPresetState.weekdays.wakeTime}
                        disabled={!recurringPresetState.weekdays.active}
                        onChange={(e) => setRecurringPresetState(prev => ({
                          ...prev,
                          weekdays: { ...prev.weekdays, wakeTime: e.target.value }
                        }))}
                        className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-navy-900 border border-amber-300/70 dark:border-amber-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#a0522d] disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-300/40 dark:border-amber-700/30">
                    <span className="text-[11px] text-slate-600 dark:text-amber-200/70">Durasi terhitung:</span>
                    <span className="font-bold text-slate-950 dark:text-white flex items-center gap-1.5 text-xs">
                      {computeSleepDuration(recurringPresetState.weekdays.sleepTime, recurringPresetState.weekdays.wakeTime)} Jam
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        computeSleepDuration(recurringPresetState.weekdays.sleepTime, recurringPresetState.weekdays.wakeTime) >= 5
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}>
                        {computeSleepDuration(recurringPresetState.weekdays.sleepTime, recurringPresetState.weekdays.wakeTime) >= 5 ? 'Cukup' : 'Kurang'}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Akhir Pekan (Sabtu - Minggu) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/70 dark:bg-black/25 border border-amber-300/60 dark:border-amber-700/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-950 dark:text-white">Akhir Pekan (Sabtu – Minggu)</h4>
                      <p className="text-[11px] text-slate-600 dark:text-amber-200/70">Waktu santai dan pemulihan stamina</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={recurringPresetState.weekends.active}
                        onChange={(e) => setRecurringPresetState(prev => ({
                          ...prev,
                          weekends: { ...prev.weekends, active: e.target.checked }
                        }))}
                        className="sr-only peer"
                      />
                      <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-navy-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#a0522d]"></div>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-amber-200 mb-1">
                        Jam Tidur
                      </label>
                      <input
                        type="time"
                        value={recurringPresetState.weekends.sleepTime}
                        disabled={!recurringPresetState.weekends.active}
                        onChange={(e) => setRecurringPresetState(prev => ({
                          ...prev,
                          weekends: { ...prev.weekends, sleepTime: e.target.value }
                        }))}
                        className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-navy-900 border border-amber-300/70 dark:border-amber-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#a0522d] disabled:opacity-50"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-amber-200 mb-1">
                        Jam Bangun
                      </label>
                      <input
                        type="time"
                        value={recurringPresetState.weekends.wakeTime}
                        disabled={!recurringPresetState.weekends.active}
                        onChange={(e) => setRecurringPresetState(prev => ({
                          ...prev,
                          weekends: { ...prev.weekends, wakeTime: e.target.value }
                        }))}
                        className="w-full px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-navy-900 border border-amber-300/70 dark:border-amber-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#a0522d] disabled:opacity-50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-amber-300/40 dark:border-amber-700/30">
                    <span className="text-[11px] text-slate-600 dark:text-amber-200/70">Durasi terhitung:</span>
                    <span className="font-bold text-slate-950 dark:text-white flex items-center gap-1.5 text-xs">
                      {computeSleepDuration(recurringPresetState.weekends.sleepTime, recurringPresetState.weekends.wakeTime)} Jam
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        computeSleepDuration(recurringPresetState.weekends.sleepTime, recurringPresetState.weekends.wakeTime) >= 5
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}>
                        {computeSleepDuration(recurringPresetState.weekends.sleepTime, recurringPresetState.weekends.wakeTime) >= 5 ? 'Cukup' : 'Kurang'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Content: Custom Mode */}
            {recurringTab === 'custom' && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 max-h-[300px] overflow-y-auto pr-1">
                {Object.keys(recurringCustomState).map(day => {
                  const dayConfig = recurringCustomState[day];
                  const dur = computeSleepDuration(dayConfig.sleepTime, dayConfig.wakeTime);
                  return (
                    <div 
                      key={day}
                      className={`p-3 rounded-2xl border transition-all ${
                        dayConfig.active 
                          ? 'bg-white/80 dark:bg-black/30 border-amber-300/70 dark:border-amber-700' 
                          : 'bg-white/30 dark:bg-black/10 border-amber-200/40 dark:border-amber-900/40 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-xs text-slate-950 dark:text-white">{day}</span>
                        <input
                          type="checkbox"
                          checked={dayConfig.active}
                          onChange={(e) => setRecurringCustomState(prev => ({
                            ...prev,
                            [day]: { ...prev[day], active: e.target.checked }
                          }))}
                          className="rounded text-[#a0522d] focus:ring-[#a0522d] w-3.5 h-3.5 cursor-pointer"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-1 text-[11px]">
                          <span className="text-slate-600 dark:text-amber-200/70">Tidur:</span>
                          <input
                            type="time"
                            value={dayConfig.sleepTime}
                            disabled={!dayConfig.active}
                            onChange={(e) => setRecurringCustomState(prev => ({
                              ...prev,
                              [day]: { ...prev[day], sleepTime: e.target.value }
                            }))}
                            className="px-1.5 py-0.5 text-[11px] rounded font-bold bg-white dark:bg-navy-900 border border-amber-300 text-slate-900 dark:text-white"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-1 text-[11px]">
                          <span className="text-slate-600 dark:text-amber-200/70">Bangun:</span>
                          <input
                            type="time"
                            value={dayConfig.wakeTime}
                            disabled={!dayConfig.active}
                            onChange={(e) => setRecurringCustomState(prev => ({
                              ...prev,
                              [day]: { ...prev[day], wakeTime: e.target.value }
                            }))}
                            className="px-1.5 py-0.5 text-[11px] rounded font-bold bg-white dark:bg-navy-900 border border-amber-300 text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>

                      <div className="mt-2 pt-1.5 border-t border-amber-200 dark:border-amber-800 flex items-center justify-between text-[10px]">
                        <span className="font-bold">{dur} Jam</span>
                        <span className={`px-1.5 py-0.2 rounded-full font-bold ${
                          dur >= 5 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {dur >= 5 ? 'Cukup' : 'Kurang'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer Action Button */}
          <div className="pt-4 mt-3 border-t border-amber-300/60 dark:border-amber-700/40 flex justify-end">
            <button
              type="button"
              onClick={handleSaveRecurring}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-bold bg-[#a0522d] hover:bg-[#8b4513] text-white shadow-md transition-all flex items-center justify-center gap-2 uppercase tracking-wider active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Terapkan Jadwal Berulang</span>
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* FEATURE 3 & 6: Grafik Tidur Mingguan (Bar Chart) & Hutang Tidur (Sleep Debt) */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Recharts Bar Chart Durasi 7 Hari dengan Garis Batas 5 Jam */}
        <div className="lg:col-span-8 bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <BarChart2 className="w-5 h-5 text-emerald-500" />
                  <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                    Grafik Tidur Mingguan (7 Hari Terakhir)
                  </h3>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Evaluasi pola tidur dengan garis merah acuan minimal standar 5 jam/malam.
                </p>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block"></span> Cukup (≥5 Jam)
                </span>
                <span className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                  <span className="w-3 h-3 rounded-sm bg-rose-500 inline-block"></span> Kurang (&lt;5 Jam)
                </span>
              </div>
            </div>

            {/* Recharts Bar Chart */}
            <div className="h-64 sm:h-72 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklySleepChartData} margin={{ top: 20, right: 20, left: -15, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.15)" />
                  <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                  <YAxis 
                    domain={[0, 10]} 
                    ticks={[0, 2, 4, 5, 6, 8, 10]} 
                    unit=" jam"
                    stroke="#94a3b8" 
                    tick={{ fontSize: 11 }} 
                  />
                  <Tooltip content={<CustomSleepTooltip />} />
                  <ReferenceLine 
                    y={5} 
                    stroke="#ef4444" 
                    strokeDasharray="4 4" 
                    strokeWidth={2}
                    label={{ 
                      value: 'Batas 5 Jam', 
                      fill: '#ef4444', 
                      position: 'top',
                      fontSize: 11,
                      fontWeight: 'bold'
                    }} 
                  />
                  <Bar dataKey="durasi" radius={[8, 8, 0, 0]}>
                    {weeklySleepChartData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.durasi >= 5 ? '#10b981' : '#f43f5e'} 
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Standar WHO & Kemenkes: Minimal 5 Jam, Rekomendasi Ideal 7–8 Jam.</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Rata-rata: {sleepDebt.avgHours} Jam/malam
            </span>
          </div>
        </div>

        {/* Right: Hutang Tidur (Sleep Debt) Summary Card (FEATURE 6) */}
        <div className="lg:col-span-4 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white rounded-[36px] p-6 sm:p-8 shadow-xl border border-indigo-900/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                Ringkasan Mingguan
              </span>
              <span className={`px-3 py-1 rounded-full text-[11px] font-bold border ${sleepDebt.statusColor}`}>
                {sleepDebt.status}
              </span>
            </div>

            <div className="my-5">
              <p className="text-xs text-indigo-300">Total Hutang Tidur (Sleep Debt):</p>
              <div className="font-gliker text-5xl font-black text-white my-1 tracking-tight">
                {sleepDebt.hours} <span className="text-2xl text-indigo-300 font-sans">Jam</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Akumulasi kekurangan tidur dibanding target standar 7 jam/malam dalam 7 hari terakhir.
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 my-4">
              <div className="bg-white/10 rounded-2xl p-3">
                <span className="text-[10px] text-indigo-300 block">Hari Cukup (≥5 Jam)</span>
                <span className="text-lg font-bold text-emerald-400">{sleepDebt.cukupCount}</span>
                <span className="text-xs text-slate-400"> / 7 hari</span>
              </div>

              <div className="bg-white/10 rounded-2xl p-3">
                <span className="text-[10px] text-indigo-300 block">Hari Kurang (&lt;5 Jam)</span>
                <span className="text-lg font-bold text-rose-400">{sleepDebt.kurangCount}</span>
                <span className="text-xs text-slate-400"> / 7 hari</span>
              </div>

              <div className="bg-white/10 rounded-2xl p-3">
                <span className="text-[10px] text-indigo-300 block">Rata-rata Tidur</span>
                <span className="text-lg font-bold text-white">{sleepDebt.avgHours}</span>
                <span className="text-xs text-slate-400"> jam</span>
              </div>

              <div className="bg-white/10 rounded-2xl p-3">
                <span className="text-[10px] text-indigo-300 block">Kualitas Bangun</span>
                <span className="text-lg font-bold text-yellow-400">⭐ {sleepDebt.avgRating}</span>
                <span className="text-xs text-slate-400"> / 5</span>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-indigo-900/40 border border-indigo-700/50 text-xs text-indigo-100 leading-relaxed">
            <strong className="block text-indigo-300 mb-1">Rekomendasi Pemulihan:</strong>
            {sleepDebt.advice}
          </div>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* CARD BIRU: Catat Kualitas Tidur & Evaluasi Harian */}
      {/* Sesuai gaya desain referensi (warna pastel sky-blue, rounded modern, navy pill button) */}
      {/* ========================================================================= */}
      <div className="w-full bg-[#bae6fd] dark:bg-[#0c4a6e]/80 rounded-[36px] p-6 sm:p-8 flex flex-col justify-between shadow-xl border border-sky-300/80 dark:border-sky-700/60 text-slate-950 dark:text-sky-50 transition-all">
        <form onSubmit={handleSubmitSleepLog} className="space-y-6">
          <div className="space-y-4">
            {/* Header */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-200/80 dark:bg-sky-900/60 text-sky-950 dark:text-sky-200 mb-2 shadow-sm">
                <BedDouble className="w-3.5 h-3.5" />
                Evaluasi & Kualitas Harian
              </span>
              <h3 className="font-gliker text-2xl font-black text-slate-950 dark:text-white tracking-tight">
                Catat Kualitas Tidur & Evaluasi Harian
              </h3>
              <p className="text-xs text-slate-700 dark:text-sky-200/80 mt-1">
                Input jam tidur aktual, rating kualitas bangun, mood kesegaran, dan faktor istirahatmu.
              </p>
            </div>

            {/* Row 1: Tanggal, Jam Tidur, Jam Bangun, Durasi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-black/25 border border-sky-300/60 dark:border-sky-700/40">
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-sky-200 mb-1">
                  Tanggal
                </label>
                <input
                  type="date"
                  value={logForm.date}
                  max={todayDateStr}
                  onChange={(e) => setLogForm(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-navy-900 border border-sky-300 dark:border-sky-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0f2d4e]"
                  required
                />
              </div>
              <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-black/25 border border-sky-300/60 dark:border-sky-700/40">
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-sky-200 mb-1">
                  Jam Tidur
                </label>
                <input
                  type="time"
                  value={logForm.sleepTime}
                  onChange={(e) => setLogForm(prev => ({ ...prev, sleepTime: e.target.value }))}
                  className="w-full px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-navy-900 border border-sky-300 dark:border-sky-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0f2d4e]"
                  required
                />
              </div>
              <div className="p-3.5 rounded-2xl bg-white/70 dark:bg-black/25 border border-sky-300/60 dark:border-sky-700/40">
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-sky-200 mb-1">
                  Jam Bangun
                </label>
                <input
                  type="time"
                  value={logForm.wakeTime}
                  onChange={(e) => setLogForm(prev => ({ ...prev, wakeTime: e.target.value }))}
                  className="w-full px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-navy-900 border border-sky-300 dark:border-sky-700 text-slate-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0f2d4e]"
                  required
                />
              </div>
              <div className="bg-white/80 dark:bg-black/30 rounded-2xl p-3.5 flex flex-col justify-between border border-sky-300/60 dark:border-sky-700/40">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-600 dark:text-sky-200/70">Durasi Otomatis:</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    formStatus === 'Cukup'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-rose-100 text-rose-800 border border-rose-300'
                  }`}>
                    {formStatus}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-[#0f2d4e] dark:text-sky-300 flex items-center justify-center font-bold shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-black text-sm text-slate-950 dark:text-white">{formDuration} Jam Istirahat</span>
                </div>
              </div>
            </div>

            {/* Rating Kualitas Tidur & Mood */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Rating 1-5 Bintang */}
              <div className="p-4 rounded-2xl bg-white/70 dark:bg-black/25 border border-sky-300/60 dark:border-sky-700/40">
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-sky-200 mb-2">
                  Rating Kualitas Tidur (1 - 5★)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setLogForm(prev => ({ ...prev, rating: star }))}
                      className={`flex-1 py-2 px-1 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                        logForm.rating >= star
                          ? 'bg-amber-100 text-amber-700 border border-amber-300 shadow-sm'
                          : 'bg-white/60 dark:bg-navy-900 text-slate-400 hover:bg-white'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${logForm.rating >= star ? 'fill-amber-400 text-amber-500' : ''}`} />
                      <span className="text-xs font-bold">{star}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mood Bangun */}
              <div className="p-4 rounded-2xl bg-white/70 dark:bg-black/25 border border-sky-300/60 dark:border-sky-700/40">
                <label className="block text-[11px] font-semibold text-slate-700 dark:text-sky-200 mb-2">
                  Kondisi / Mood Saat Bangun
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'segar', emoji: '😄', label: 'Segar' },
                    { id: 'biasa', emoji: '😐', label: 'Biasa' },
                    { id: 'lelah', emoji: '😫', label: 'Lelah' }
                  ].map(m => (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setLogForm(prev => ({ ...prev, mood: m.id }))}
                      className={`py-2 px-2 rounded-xl border text-center transition-all ${
                        logForm.mood === m.id
                          ? 'bg-sky-500/20 border-[#0f2d4e] dark:border-sky-400 text-slate-950 dark:text-white font-bold shadow-sm'
                          : 'bg-white/60 dark:bg-navy-900 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <span className="text-base block">{m.emoji}</span>
                      <span className="text-xs font-bold">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Catatan / Faktor yang memengaruhi tidur */}
            <div className="p-4 rounded-2xl bg-white/70 dark:bg-black/25 border border-sky-300/60 dark:border-sky-700/40 space-y-2">
              <label className="block text-[11px] font-semibold text-slate-700 dark:text-sky-200">
                Catatan / Faktor Memengaruhi Tidur
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {quickNotesOptions.map((chip, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => handleAddQuickNote(chip)}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-black/30 hover:bg-white text-slate-800 dark:text-sky-200 transition-all border border-sky-300/60 dark:border-sky-700 shadow-xs"
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Action Button (Dark Navy Pill Button matching Screenshot Reference) */}
          <div className="pt-4 border-t border-sky-300/60 dark:border-sky-700/40 flex justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 rounded-full text-xs font-bold bg-[#0f2d4e] hover:bg-[#0a1e34] text-white shadow-md transition-all flex items-center justify-center gap-2 uppercase tracking-wider active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Catatan Tidur Hari Ini</span>
            </button>
          </div>
        </form>
      </div>

      {/* ========================================================================= */}
      {/* FEATURE 7: Tips Tidur Sesuai Profil (Usia & Golongan Kesibukan) */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                Tips Tidur Sesuai Profil Anda
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Rekomendasi higiene tidur terpersonalisasi berdasarkan usia ({userAge}) dan aktivitas ({userActivity === 'luar_rumah' ? 'Luar Rumah' : 'Dalam Rumah'}).
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setTipsFilter('profile')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                tipsFilter === 'profile'
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              ★ Sesuai Profil Saya
            </button>
            <button
              onClick={() => setTipsFilter('dewasa')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                tipsFilter === 'dewasa'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Dewasa (18-59 th)
            </button>
            <button
              onClick={() => setTipsFilter('lansia')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                tipsFilter === 'lansia'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Lansia (≥60 th)
            </button>
            <button
              onClick={() => setTipsFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                tipsFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              Semua Tips
            </button>
          </div>
        </div>

        {/* Tips Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTips.map((tip) => {
            const isExpanded = expandedTipId === tip.id;
            return (
              <div
                key={tip.id}
                className="p-5 rounded-[28px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 uppercase tracking-wider">
                      {tip.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold">
                      {tip.tag}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 group-hover:text-amber-500 transition-colors">
                    {tip.title}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {tip.summary}
                  </p>

                  {/* Expandable Scientific Details */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-slate-200 dark:border-navy-700 text-xs text-slate-500 dark:text-slate-400 leading-relaxed animate-fadeIn">
                      <strong className="block text-slate-700 dark:text-slate-200 mb-1">Penjelasan Ilmiah:</strong>
                      {tip.detail}
                    </div>
                  )}
                </div>

                <div className="pt-4 mt-3 border-t border-slate-200/60 dark:border-navy-700 flex items-center justify-between">
                  <span className="text-[10px] font-medium text-slate-400 capitalize">
                    {tip.ageGroup === 'all' ? 'Semua Usia' : tip.ageGroup} • {tip.activityGroup === 'all' ? 'Semua Aktivitas' : tip.activityGroup === 'luar_rumah' ? 'Luar Rumah' : 'Dalam Rumah'}
                  </span>
                  <button
                    onClick={() => toggleExpandTip(tip.id)}
                    className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-0.5"
                  >
                    <span>{isExpanded ? 'Tutup' : 'Pelajari'}</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Shortcut ke Menu Target Minum */}
      <div className="bg-gradient-to-r from-sky-50 to-blue-50 dark:from-navy-900 dark:to-navy-800 rounded-[32px] p-6 sm:p-8 border border-sky-100 dark:border-navy-700 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center shrink-0">
            <Droplet className="w-7 h-7 fill-sky-500" />
          </div>
          <div>
            <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
              Target & Jadwal Minum Air
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Atur target harian, ukuran gelas, dan catat konsumsi air di menu khusus Target Minum.
            </p>
          </div>
        </div>
        <Link
          to="/target-minum"
          className="px-6 py-3.5 rounded-full font-bold text-xs bg-sky-500 hover:bg-sky-600 text-white shadow-md shadow-sky-500/20 transition-all flex items-center gap-2 whitespace-nowrap active:scale-95"
        >
          <span>Buka Target Minum</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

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
