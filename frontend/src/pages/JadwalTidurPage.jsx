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
  Trash2,
  Plus,
  PauseCircle,
  PlayCircle,
  Sliders,
  BedDouble,
  BarChart2,
  HelpCircle,
  List,
  Grid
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
    sleepHistory,
    logDailySleep,
    deleteSleepLog,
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
  const isDaytime = currentHour >= 6 && currentHour < 18;

  // Format digital clock HH:mm:ss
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
  // FEATURE 1: Riwayat Tidur Harian State (List vs Calendar View)
  // ----------------------------------------------------
  const [historyViewMode, setHistoryViewMode] = useState('list'); // 'list' | 'grid'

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

          {/* FEATURE 8: Toggle Mode Libur Button */}
          <button
            onClick={toggleHolidayMode}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm ${
              sleepSchedule.isHolidayMode 
                ? 'bg-amber-500 text-white hover:bg-amber-600'
                : (isDaytime ? 'bg-white/70 hover:bg-white text-slate-800' : 'bg-white/10 hover:bg-white/20 text-white')
            }`}
            title="Nyalakan/matikan mode libur untuk menjeda alarm sementara"
          >
            {sleepSchedule.isHolidayMode ? (
              <>
                <PlayCircle className="w-4 h-4 text-white" />
                <span>Mode Libur: AKTIF</span>
              </>
            ) : (
              <>
                <PauseCircle className="w-4 h-4" />
                <span>Mode Libur: NONAKTIF</span>
              </>
            )}
          </button>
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

            {/* Card 3: Total Tidur & Status Otomatis (FEATURE 2) */}
            <div className="bg-[#86efac] dark:bg-[#064e3b] rounded-3xl p-5 flex flex-col justify-between text-slate-900 dark:text-emerald-100 shadow-md">
              <div>
                <p className="text-xs font-semibold">Total Tidur Otomatis</p>
                <div className="font-gliker text-4xl font-black text-slate-950 dark:text-white my-2">
                  {totalSleepHours} <span className="text-xl">Jam</span>
                </div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${sleepImpact.color}`}>
                  {totalSleepHours >= 5 ? 'Cukup (≥5 Jam)' : 'Kurang (<5 Jam)'}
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
      {/* FEATURE 4: Jadwal Berulang per Hari (Recurring Daily Schedule) */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-indigo-500" />
              <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                Jadwal Berulang per Hari
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Atur waktu tidur dan bangun otomatis per hari aktif agar tidak perlu mengatur ulang setiap hari.
            </p>
          </div>

          {/* Mode Switch Tabs: Preset (Hari Kerja/Akhir Pekan) vs Kustom Tiap Hari */}
          <div className="flex items-center bg-slate-100 dark:bg-navy-800 p-1 rounded-2xl">
            <button
              onClick={() => setRecurringTab('preset')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                recurringTab === 'preset'
                  ? 'bg-white dark:bg-navy-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Preset Hari Kerja & Akhir Pekan
            </button>
            <button
              onClick={() => setRecurringTab('custom')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                recurringTab === 'custom'
                  ? 'bg-white dark:bg-navy-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Kustom Tiap Hari
            </button>
          </div>
        </div>

        {/* Tab 1: Preset Hari Kerja (Senin-Jumat) & Akhir Pekan (Sabtu-Minggu) */}
        {recurringTab === 'preset' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Hari Kerja (Senin - Jumat) */}
            <div className="p-6 rounded-[28px] bg-slate-50 dark:bg-navy-800/60 border border-slate-200/80 dark:border-navy-700 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">Hari Kerja (Senin – Jumat)</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Rutinitas kerja dan aktivitas harian</p>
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
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-navy-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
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
                    className="w-full px-4 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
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
                    className="w-full px-4 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Automatic duration calculation */}
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-400">Durasi terhitung:</span>
                <span className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                  {computeSleepDuration(recurringPresetState.weekdays.sleepTime, recurringPresetState.weekdays.wakeTime)} Jam
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${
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
            <div className="p-6 rounded-[28px] bg-slate-50 dark:bg-navy-800/60 border border-slate-200/80 dark:border-navy-700 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">Akhir Pekan (Sabtu – Minggu)</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Waktu santai dan pemulihan stamina</p>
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
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-navy-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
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
                    className="w-full px-4 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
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
                    className="w-full px-4 py-2.5 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Automatic duration calculation */}
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200 dark:border-navy-700">
                <span className="text-slate-500 dark:text-slate-400">Durasi terhitung:</span>
                <span className="font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                  {computeSleepDuration(recurringPresetState.weekends.sleepTime, recurringPresetState.weekends.wakeTime)} Jam
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${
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

        {/* Tab 2: Kustom Tiap Hari (Senin - Minggu) */}
        {recurringTab === 'custom' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Object.keys(recurringCustomState).map(day => {
              const dayConfig = recurringCustomState[day];
              const dur = computeSleepDuration(dayConfig.sleepTime, dayConfig.wakeTime);
              return (
                <div 
                  key={day}
                  className={`p-4 rounded-2xl border transition-all ${
                    dayConfig.active 
                      ? 'bg-slate-50 dark:bg-navy-800/80 border-slate-200 dark:border-navy-700' 
                      : 'bg-slate-100/50 dark:bg-navy-900/40 border-slate-200/50 dark:border-navy-800 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-xs text-slate-900 dark:text-white">{day}</span>
                    <input
                      type="checkbox"
                      checked={dayConfig.active}
                      onChange={(e) => setRecurringCustomState(prev => ({
                        ...prev,
                        [day]: { ...prev[day], active: e.target.checked }
                      }))}
                      className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500">Tidur:</span>
                      <input
                        type="time"
                        value={dayConfig.sleepTime}
                        disabled={!dayConfig.active}
                        onChange={(e) => setRecurringCustomState(prev => ({
                          ...prev,
                          [day]: { ...prev[day], sleepTime: e.target.value }
                        }))}
                        className="px-2 py-1 text-xs rounded-lg font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-800 dark:text-white"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500">Bangun:</span>
                      <input
                        type="time"
                        value={dayConfig.wakeTime}
                        disabled={!dayConfig.active}
                        onChange={(e) => setRecurringCustomState(prev => ({
                          ...prev,
                          [day]: { ...prev[day], wakeTime: e.target.value }
                        }))}
                        className="px-2 py-1 text-xs rounded-lg font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-800 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200/60 dark:border-navy-700 flex items-center justify-between text-[10px]">
                    <span className="text-slate-400">{dur} Jam</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold ${
                      dur >= 5 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                    }`}>
                      {dur >= 5 ? 'Cukup' : 'Kurang'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex justify-end pt-2">
          <button
            onClick={handleSaveRecurring}
            className="px-6 py-3 rounded-full text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/20 transition-all flex items-center gap-2 active:scale-95"
          >
            <Check className="w-4 h-4" />
            <span>Terapkan Jadwal Berulang</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FEATURE 5 & 9: Form Catat Kualitas Tidur Harian & Catatan Faktor */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-6">
        <div className="flex items-center gap-2">
          <BedDouble className="w-5 h-5 text-emerald-500" />
          <div>
            <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
              Catat Kualitas Tidur & Evaluasi Harian
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Input jam tidur aktual, skor kualitas bangun, emoji kesegaran, dan faktor yang memengaruhi tidur Anda.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmitSleepLog} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Tanggal */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Tanggal Evaluasi
              </label>
              <input
                type="date"
                value={logForm.date}
                max={todayDateStr}
                onChange={(e) => setLogForm(prev => ({ ...prev, date: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-2xl text-sm font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            {/* Jam Mulai Tidur */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Jam Tidur Malam
              </label>
              <input
                type="time"
                value={logForm.sleepTime}
                onChange={(e) => setLogForm(prev => ({ ...prev, sleepTime: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-2xl text-sm font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

            {/* Jam Bangun Pagi */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Jam Bangun Pagi
              </label>
              <input
                type="time"
                value={logForm.wakeTime}
                onChange={(e) => setLogForm(prev => ({ ...prev, wakeTime: e.target.value }))}
                className="w-full px-4 py-2.5 rounded-2xl text-sm font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                required
              />
            </div>

          </div>

          {/* Kalkulasi Otomatis Durasi & Status (FEATURE 2) */}
          <div className="bg-slate-50 dark:bg-navy-800/60 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-200/60 dark:border-navy-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Durasi Tidur Otomatis:</span>
                <div className="font-bold text-base text-slate-900 dark:text-white">
                  {formDuration} Jam Istirahat
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">Status Standar:</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                formStatus === 'Cukup'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300'
                  : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300'
              }`}>
                {formStatus} (Acuan: {formStatus === 'Cukup' ? '≥ 5 Jam' : '< 5 Jam'})
              </span>
            </div>
          </div>

          {/* Rating Kualitas Tidur (Skor 1-5 & Emoji Mood) (FEATURE 5) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Rating Bintang 1-5 */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Rating Kualitas Tidur (1 - 5 Bintang)
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setLogForm(prev => ({ ...prev, rating: star }))}
                    className={`p-2.5 rounded-2xl transition-all flex items-center gap-1.5 ${
                      logForm.rating >= star
                        ? 'bg-amber-100 dark:bg-amber-950/50 text-amber-500 border border-amber-300 dark:border-amber-700'
                        : 'bg-slate-100 dark:bg-navy-800 text-slate-400 hover:bg-slate-200'
                    }`}
                  >
                    <Star className={`w-5 h-5 ${logForm.rating >= star ? 'fill-amber-400' : ''}`} />
                    <span className="text-xs font-bold">{star}</span>
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-slate-400 mt-1 block">
                {logForm.rating === 5 && 'Sangat Nyenyak & Segar Penuh'}
                {logForm.rating === 4 && 'Nyenyak & Bangun Nyaman'}
                {logForm.rating === 3 && 'Cukup, Sempat Terbangun Sebentar'}
                {logForm.rating === 2 && 'Kurang Nyenyak & Gelisah'}
                {logForm.rating === 1 && 'Sangat Buruk / Sering Terjaga'}
              </span>
            </div>

            {/* Pilihan Emoji Mood Bangun */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Kondisi Fisik Saat Bangun
              </label>
              <div className="grid grid-cols-3 gap-2">
                
                {/* Segar */}
                <button
                  type="button"
                  onClick={() => setLogForm(prev => ({ ...prev, mood: 'segar' }))}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    logForm.mood === 'segar'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-700 dark:text-emerald-300 font-bold shadow-sm'
                      : 'bg-slate-50 dark:bg-navy-800 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-2xl mb-1">😄</div>
                  <span className="text-xs">Segar</span>
                </button>

                {/* Biasa */}
                <button
                  type="button"
                  onClick={() => setLogForm(prev => ({ ...prev, mood: 'biasa' }))}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    logForm.mood === 'biasa'
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-amber-700 dark:text-amber-300 font-bold shadow-sm'
                      : 'bg-slate-50 dark:bg-navy-800 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-2xl mb-1">😐</div>
                  <span className="text-xs">Biasa</span>
                </button>

                {/* Lelah */}
                <button
                  type="button"
                  onClick={() => setLogForm(prev => ({ ...prev, mood: 'lelah' }))}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    logForm.mood === 'lelah'
                      ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-700 dark:text-rose-300 font-bold shadow-sm'
                      : 'bg-slate-50 dark:bg-navy-800 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-2xl mb-1">😫</div>
                  <span className="text-xs">Lelah</span>
                </button>

              </div>
            </div>

          </div>

          {/* FEATURE 9: Catatan Harian & Faktor yang Memengaruhi Tidur */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Catatan Harian (Faktor yang Memengaruhi Tidur)
            </label>
            <textarea
              rows={2}
              value={logForm.note}
              onChange={(e) => setLogForm(prev => ({ ...prev, note: e.target.value }))}
              placeholder="Contoh: Minum kopi malam hari, lembur tugas deadline, atau kamar terlalu gerah..."
              className="w-full px-4 py-3 rounded-2xl text-xs bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed"
            />

            {/* Quick chips selector */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] text-slate-500 font-medium">Saran faktor cepat:</span>
              {quickNotesOptions.map((chip, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => handleAddQuickNote(chip)}
                  className="px-2.5 py-1 rounded-full text-[11px] bg-slate-100 dark:bg-navy-800 hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-navy-700 text-slate-600 dark:text-slate-300 transition-all border border-slate-200/60 dark:border-navy-700"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-8 py-3.5 rounded-full text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2 active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Catatan Tidur Hari Ini</span>
            </button>
          </div>

        </form>
      </div>

      {/* ========================================================================= */}
      {/* FEATURE 1: Riwayat Tidur Harian (List View & Grid / Kalender) */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                Riwayat Tidur Harian & Pola Istirahat
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Daftar jam tidur dan bangun harian pengguna untuk melihat konsistensi ritme tidur.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-slate-100 dark:bg-navy-800 p-1 rounded-2xl">
              <button
                onClick={() => setHistoryViewMode('list')}
                className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                  historyViewMode === 'list'
                    ? 'bg-white dark:bg-navy-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
                title="Tampilan Tabel / Daftar"
              >
                <List className="w-4 h-4" />
                <span className="hidden sm:inline">Daftar</span>
              </button>
              <button
                onClick={() => setHistoryViewMode('grid')}
                className={`p-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                  historyViewMode === 'grid'
                    ? 'bg-white dark:bg-navy-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
                title="Tampilan Kalender / Kartu"
              >
                <Grid className="w-4 h-4" />
                <span className="hidden sm:inline">Kalender</span>
              </button>
            </div>
          </div>
        </div>

        {/* List View */}
        {historyViewMode === 'list' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-navy-800 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-4">Hari & Tanggal</th>
                  <th className="py-3 px-4">Jam Tidur → Bangun</th>
                  <th className="py-3 px-4">Durasi & Status</th>
                  <th className="py-3 px-4">Kualitas / Mood</th>
                  <th className="py-3 px-4">Catatan Faktor</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                {sleepHistory.slice().reverse().map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 dark:hover:bg-navy-800/40 transition-colors">
                    
                    {/* Hari & Tanggal */}
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {item.dayName}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {item.date}
                      </div>
                    </td>

                    {/* Jam Tidur -> Bangun */}
                    <td className="py-3.5 px-4 font-mono font-medium text-slate-800 dark:text-slate-200">
                      {item.sleepTime} → {item.wakeTime}
                    </td>

                    {/* Durasi & Status (FEATURE 2) */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {item.duration} Jam
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'Cukup' || item.duration >= 5
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                        }`}>
                          {item.status || (item.duration >= 5 ? 'Cukup' : 'Kurang')}
                        </span>
                      </div>
                    </td>

                    {/* Mood & Rating (FEATURE 5) */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">
                          {item.mood === 'segar' && '😄'}
                          {item.mood === 'biasa' && '😐'}
                          {item.mood === 'lelah' && '😫'}
                        </span>
                        <span className="text-slate-700 dark:text-slate-300 capitalize text-xs">
                          {item.mood || 'Segar'}
                        </span>
                        <span className="text-amber-500 font-bold ml-1 text-xs">
                          ({item.rating || 4}★)
                        </span>
                      </div>
                    </td>

                    {/* Catatan (FEATURE 9) */}
                    <td className="py-3.5 px-4 max-w-xs truncate text-slate-600 dark:text-slate-400 text-xs">
                      {item.note ? `"${item.note}"` : <span className="text-slate-300 dark:text-slate-600 italic">-</span>}
                    </td>

                    {/* Aksi Delete */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => deleteSleepLog(item.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        title="Hapus Catatan"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Grid / Calendar View */}
        {historyViewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {sleepHistory.slice().reverse().map((item) => (
              <div 
                key={item.id}
                className="p-5 rounded-[24px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-bold text-sm text-slate-900 dark:text-white">{item.dayName}</h5>
                    <span className="text-[11px] text-slate-400">{item.date}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    item.duration >= 5
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                  }`}>
                    {item.duration >= 5 ? 'Cukup' : 'Kurang'}
                  </span>
                </div>

                <div className="bg-white dark:bg-navy-900 rounded-xl p-3 flex items-center justify-between font-mono text-xs text-slate-800 dark:text-slate-200">
                  <span>Tidur: {item.sleepTime}</span>
                  <span>Bangun: {item.wakeTime}</span>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <div className="flex items-center gap-1 font-bold text-slate-800 dark:text-white">
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{item.duration} Jam</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-700 dark:text-slate-300">
                    <span>{item.mood === 'segar' ? '😄' : item.mood === 'biasa' ? '😐' : '😫'}</span>
                    <span className="text-amber-500 font-bold">({item.rating || 4}★)</span>
                  </div>
                </div>

                {item.note && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 italic bg-slate-100/70 dark:bg-navy-900/60 p-2.5 rounded-xl border border-slate-200/40 dark:border-navy-700 line-clamp-2">
                    "{item.note}"
                  </p>
                )}

                <button
                  onClick={() => deleteSleepLog(item.id)}
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 p-1 rounded-lg text-slate-400 hover:text-red-500 transition-opacity"
                  title="Hapus"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}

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
