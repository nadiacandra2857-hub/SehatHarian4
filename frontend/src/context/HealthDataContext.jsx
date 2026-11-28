import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOTIVATIONAL_QUOTES } from '../services/api';

const HealthDataContext = createContext();

export const HealthDataProvider = ({ children }) => {
  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Attendance & 3-Month Period State
  const [attendanceDate, setAttendanceDate] = useState(() => {
    return localStorage.getItem('sehatharian_last_absen_date') || '';
  });
  const [attendanceCount, setAttendanceCount] = useState(() => {
    return Number(localStorage.getItem('sehatharian_absen_count') || 80);
  });
  const [challengeDay, setChallengeDay] = useState(() => {
    return Number(localStorage.getItem('sehatharian_challenge_day') || 90);
  });

  const isCheckedInToday = attendanceDate === todayStr;

  const handleCheckIn = () => {
    if (isCheckedInToday) return false;
    const newCount = attendanceCount + 1;
    setAttendanceDate(todayStr);
    setAttendanceCount(newCount);
    localStorage.setItem('sehatharian_last_absen_date', todayStr);
    localStorage.setItem('sehatharian_absen_count', newCount.toString());
    return true;
  };

  // Attendance rate (% over 90-day period)
  const attendanceRate = Math.min(100, Math.round((attendanceCount / challengeDay) * 100)) || 89;

  // Real-time population inactive data (SKI 2023 37.4%, WHO 31%)
  const [inactiveStats] = useState({
    percentage: '37.4%',
    label: 'Masyarakat kurang aktif',
    source: 'Kemenkes RI SKI 2023 & WHO 2022',
    lastUpdated: 'Baru saja',
  });

  // Daily motivational quote
  const [dailyQuote] = useState(() => {
    const dayIndex = new Date().getDate() % MOTIVATIONAL_QUOTES.length;
    return MOTIVATIONAL_QUOTES[dayIndex];
  });

  // 2. Sleep Schedule State
  const [sleepSchedule, setSleepSchedule] = useState(() => {
    const saved = localStorage.getItem('sehatharian_sleep');
    return saved ? JSON.parse(saved) : {
      wakeTime: '06:00',
      sleepTime: '22:00',
      wakeRingtone: 'gentle_chime',
      sleepRingtone: 'calm_waves',
      wakeReminderMinutes: 10,
      sleepReminderMinutes: 10,
    };
  });

  useEffect(() => {
    localStorage.setItem('sehatharian_sleep', JSON.stringify(sleepSchedule));
  }, [sleepSchedule]);

  // Compute sleep duration in hours
  const computeSleepDuration = (sleepTime, wakeTime) => {
    const [sHour, sMin] = sleepTime.split(':').map(Number);
    const [wHour, wMin] = wakeTime.split(':').map(Number);
    let sDate = new Date(2026, 0, 1, sHour, sMin);
    let wDate = new Date(2026, 0, 1, wHour, wMin);
    if (wDate <= sDate) {
      wDate.setDate(wDate.getDate() + 1);
    }
    const diffHours = (wDate - sDate) / (1000 * 60 * 60);
    return Math.round(diffHours * 10) / 10;
  };

  const totalSleepHours = computeSleepDuration(sleepSchedule.sleepTime, sleepSchedule.wakeTime);

  // Sleep assessment based on PRD standards
  const getSleepImpact = (hours) => {
    if (hours < 5) {
      return {
        status: 'Kurang',
        color: 'text-red-500 bg-red-50 dark:bg-red-950/40',
        impact: 'Di bawah standar! Tubuh rentan kelelahan, sulit konsentrasi, dan suasana hati mudah terganggu. Evaluasi & rekomendasi pola tidur diaktifkan.'
      };
    } else if (hours < 7) {
      return {
        status: 'Cukup',
        color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/40',
        impact: 'Memenuhi standar minimal (≥5 jam), namun disarankan menambah durasi tidur agar pemulihan tubuh lebih optimal.'
      };
    } else if (hours <= 9) {
      return {
        status: 'Sangat Baik',
        color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40',
        impact: 'Waktu istirahat ideal! Memperbaiki regenerasi sel, menjaga imunitas dan fokus tetap prima sepanjang hari.'
      };
    } else {
      return {
        status: 'Berlebih',
        color: 'text-orange-500 bg-orange-50 dark:bg-orange-950/40',
        impact: 'Tidur berlebih (>9 jam) dapat memicu rasa lemas dan siklus sirkadian melambat sepanjang hari.'
      };
    }
  };

  const sleepImpact = getSleepImpact(totalSleepHours);

  // 3. Water Hydration State
  const [waterData, setWaterData] = useState(() => {
    const saved = localStorage.getItem('sehatharian_water');
    return saved ? JSON.parse(saved) : {
      targetMl: 2000,
      isTargetLocked: true, // locked once user clicks simpan
      cupSize: 200,
      consumedMl: 1200,
      date: todayStr,
      logs: [
        { time: '06:30', ml: 200, label: 'Setelah Bangun Tidur' },
        { time: '09:00', ml: 200, label: 'Sela Aktivitas Pagi' },
        { time: '11:30', ml: 200, label: 'Sebelum Makan Siang' },
        { time: '13:30', ml: 200, label: 'Setelah Makan Siang' },
        { time: '16:00', ml: 200, label: 'Sore Hari' },
        { time: '18:30', ml: 200, label: 'Sebelum Makan Malam' },
      ]
    };
  });

  useEffect(() => {
    localStorage.setItem('sehatharian_water', JSON.stringify(waterData));
  }, [waterData]);

  const saveWaterTarget = (newTarget, cupSize) => {
    setWaterData(prev => ({
      ...prev,
      targetMl: newTarget,
      cupSize: cupSize || prev.cupSize,
      isTargetLocked: true,
    }));
  };

  const logDrink = (amount) => {
    const ml = amount || waterData.cupSize || 200;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setWaterData(prev => ({
      ...prev,
      consumedMl: prev.consumedMl + ml,
      logs: [{ time: timeStr, ml, label: 'Minum Segelas Air' }, ...prev.logs],
    }));
  };

  const waterPercentage = Math.round((waterData.consumedMl / waterData.targetMl) * 100);

  const getWaterEvaluation = (pct) => {
    if (pct < 50) {
      return {
        status: 'Perlu Ditingkatkan',
        message: 'Asupan air belum mencapai 50% target harian. Minumlah segelas air sekarang untuk mencegah dehidrasi!',
        badgeClass: 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300'
      };
    } else if (pct < 100) {
      return {
        status: 'Hampir Tercapai',
        message: `Bagus! Hidrasi sudah mencapai ${pct}%. Tinggal sedikit lagi untuk menuntaskan target harimu. Semangat!`,
        badgeClass: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300'
      };
    } else {
      return {
        status: 'Target Tercapai!',
        message: 'Luar biasa! Target hidrasi 100% terpenuhi hari ini. Tubuhmu terhidrasi dengan sangat optimal!',
        badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300'
      };
    }
  };

  const waterEvaluation = getWaterEvaluation(waterPercentage);

  // 4. Workout State
  const [workoutStats, setWorkoutStats] = useState(() => {
    const saved = localStorage.getItem('sehatharian_workout_stats');
    return saved ? JSON.parse(saved) : {
      weeklySessions: 5,
      todayMinutes: 30,
      totalWeeklyMinutes: 145,
      completedToday: true,
    };
  });

  const recordWorkoutSession = (exerciseName, durationSeconds) => {
    const mins = Math.ceil(durationSeconds / 60);
    setWorkoutStats(prev => ({
      ...prev,
      weeklySessions: prev.weeklySessions + 1,
      todayMinutes: prev.todayMinutes + mins,
      totalWeeklyMinutes: prev.totalWeeklyMinutes + mins,
      completedToday: true,
    }));
  };

  // 5. Weekly Evaluation Chart Data (Recharts format)
  const weeklyChartData = [
    { day: 'Minggu', air: 2400, tidur: 8.0, workout: 30 },
    { day: 'Senin', air: 2100, tidur: 7.5, workout: 45 },
    { day: 'Selasa', air: 1900, tidur: 6.5, workout: 25 },
    { day: 'Rabu', air: 2200, tidur: 7.0, workout: 30 },
    { day: 'Kamis', air: 2000, tidur: 8.0, workout: 40 },
    { day: 'Jum\'at', air: waterData.consumedMl, tidur: totalSleepHours, workout: workoutStats.todayMinutes },
    { day: 'Sabtu', air: 0, tidur: 0, workout: 0 }, // not arrived yet
  ];

  return (
    <HealthDataContext.Provider value={{
      // Attendance
      attendanceDate,
      attendanceCount,
      challengeDay,
      attendanceRate,
      isCheckedInToday,
      handleCheckIn,
      inactiveStats,
      dailyQuote,

      // Sleep
      sleepSchedule,
      setSleepSchedule,
      totalSleepHours,
      sleepImpact,

      // Water
      waterData,
      saveWaterTarget,
      logDrink,
      waterPercentage,
      waterEvaluation,

      // Workout
      workoutStats,
      recordWorkoutSession,

      // Weekly Chart Data
      weeklyChartData,
    }}>
      {children}
    </HealthDataContext.Provider>
  );
};

export const useHealthData = () => useContext(HealthDataContext);
