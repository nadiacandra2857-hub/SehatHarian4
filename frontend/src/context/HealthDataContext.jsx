import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { MOTIVATIONAL_QUOTES } from '../services/api';
import { useAuth } from './AuthContext';

const HealthDataContext = createContext();

export const HealthDataProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const todayStr = new Date().toISOString().split('T')[0];

  // 1. Attendance & Challenge Period State
  const [attendanceDate, setAttendanceDate] = useState(() => {
    return localStorage.getItem('sehatharian_last_absen_date') || '';
  });
  const [attendanceCount, setAttendanceCount] = useState(() => {
    return Number(localStorage.getItem('sehatharian_absen_count')) || 0;
  });
  const [challengeDay, setChallengeDayState] = useState(() => {
    return Number(localStorage.getItem('sehatharian_challenge_day')) || 90;
  });

  const setChallengeDay = (val) => {
    const num = Number(val) || 90;
    setChallengeDayState(num);
    localStorage.setItem('sehatharian_challenge_day', num.toString());
  };

  // Sync challengeDay with currentUser if present
  useEffect(() => {
    if (currentUser?.challengeDay) {
      const num = Number(currentUser.challengeDay) || 90;
      setChallengeDayState(num);
      localStorage.setItem('sehatharian_challenge_day', num.toString());
    }
  }, [currentUser?.challengeDay]);

  const isCheckedInToday = attendanceDate === todayStr;

  // Attendance rate starts at 100% per user requirement
  const [attendanceRate, setAttendanceRate] = useState(() => {
    const saved = localStorage.getItem('sehatharian_attendance_rate');
    return saved !== null ? Number(saved) : 100;
  });

  // Daily check-in records for weekly chart (starts at 0 and populates upon absen)
  const [dailyAbsenRecords, setDailyAbsenRecords] = useState(() => {
    try {
      const saved = localStorage.getItem('sehatharian_daily_absen_records');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Check 24-hour absence penalty: if user hasn't checked in within 24 hours, decrease by 1%
  useEffect(() => {
    const lastEvalDate = localStorage.getItem('sehatharian_last_eval_date');
    if (!lastEvalDate) {
      localStorage.setItem('sehatharian_last_eval_date', todayStr);
      return;
    }

    if (lastEvalDate !== todayStr) {
      const d1 = new Date(lastEvalDate);
      const d2 = new Date(todayStr);
      const diffTime = d2.getTime() - d1.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 0) {
        // If user already checked in on lastEvalDate, only intervening days were missed
        let missedDays = diffDays;
        if (attendanceDate === lastEvalDate) {
          missedDays = diffDays - 1;
        }

        if (missedDays > 0) {
          setAttendanceRate(prev => {
            const newRate = Math.max(0, prev - missedDays * 1);
            localStorage.setItem('sehatharian_attendance_rate', newRate.toString());
            return newRate;
          });
        }
        localStorage.setItem('sehatharian_last_eval_date', todayStr);
      }
    }
  }, [todayStr, attendanceDate]);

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

  // 2. Sleep Schedule & Detailed Tracking State
  const DEFAULT_SLEEP_SCHEDULE = {
    wakeTime: '06:00',
    sleepTime: '22:00',
    wakeRingtone: 'gentle_chime',
    sleepRingtone: 'calm_waves',
    wakeReminderMinutes: 10,
    sleepReminderMinutes: 10,
    isHolidayMode: false,
    recurringMode: 'preset', // 'preset' (weekday/weekend) | 'custom' (per hari)
    recurringPreset: {
      weekdays: { active: true, sleepTime: '22:00', wakeTime: '06:00', label: 'Senin - Jumat' },
      weekends: { active: true, sleepTime: '23:00', wakeTime: '07:00', label: 'Sabtu - Minggu' },
    },
    recurringCustom: {
      'Senin': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Selasa': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Rabu': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Kamis': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Jumat': { active: true, sleepTime: '22:00', wakeTime: '06:00' },
      'Sabtu': { active: true, sleepTime: '23:00', wakeTime: '07:00' },
      'Minggu': { active: true, sleepTime: '23:00', wakeTime: '07:00' },
    }
  };

  const DEFAULT_SLEEP_HISTORY = [
    { id: 'sh-1', date: '2026-11-22', dayName: 'Minggu', sleepTime: '23:00', wakeTime: '07:00', duration: 8.0, status: 'Cukup', rating: 5, mood: 'segar', note: 'Tidur nyenyak akhir pekan tanpa gangguan' },
    { id: 'sh-2', date: '2026-11-23', dayName: 'Senin', sleepTime: '23:00', wakeTime: '06:30', duration: 7.5, status: 'Cukup', rating: 4, mood: 'segar', note: 'Bangun pagi segar siap kerja' },
    { id: 'sh-3', date: '2026-11-24', dayName: 'Selasa', sleepTime: '23:30', wakeTime: '06:00', duration: 6.5, status: 'Cukup', rating: 4, mood: 'biasa', note: 'Minum teh chamomile sebelum tidur' },
    { id: 'sh-4', date: '2026-11-25', dayName: 'Rabu', sleepTime: '00:30', wakeTime: '05:00', duration: 4.5, status: 'Kurang', rating: 2, mood: 'lelah', note: 'Lembur tugas sampai larut malam' },
    { id: 'sh-5', date: '2026-11-26', dayName: 'Kamis', sleepTime: '22:30', wakeTime: '06:00', duration: 7.5, status: 'Cukup', rating: 5, mood: 'segar', note: 'Tidur lebih awal setelah capek lembur' },
    { id: 'sh-6', date: '2026-11-27', dayName: 'Jumat', sleepTime: '01:00', wakeTime: '05:30', duration: 4.5, status: 'Kurang', rating: 2, mood: 'lelah', note: 'Kopi malam hari & begadang tugas' },
    { id: 'sh-7', date: '2026-11-28', dayName: 'Sabtu', sleepTime: '22:30', wakeTime: '06:30', duration: 8.0, status: 'Cukup', rating: 5, mood: 'segar', note: 'Kondisi rileks, udara sejuk' },
  ];

  const [sleepSchedule, setSleepSchedule] = useState(() => {
    const saved = localStorage.getItem('sehatharian_sleep');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_SLEEP_SCHEDULE, ...parsed };
      } catch (e) {
        return DEFAULT_SLEEP_SCHEDULE;
      }
    }
    return DEFAULT_SLEEP_SCHEDULE;
  });

  const [sleepHistory, setSleepHistory] = useState(() => {
    const saved = localStorage.getItem('sehatharian_sleep_history');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        return DEFAULT_SLEEP_HISTORY;
      }
    }
    return DEFAULT_SLEEP_HISTORY;
  });

  useEffect(() => {
    localStorage.setItem('sehatharian_sleep', JSON.stringify(sleepSchedule));
  }, [sleepSchedule]);

  useEffect(() => {
    localStorage.setItem('sehatharian_sleep_history', JSON.stringify(sleepHistory));
  }, [sleepHistory]);

  // Compute sleep duration in hours from two "HH:mm" strings
  const computeSleepDuration = (sleepTime, wakeTime) => {
    if (!sleepTime || !wakeTime) return 0;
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

  // Sleep assessment based on PRD standards (≥ 5 hours is Cukup, < 5 is Kurang)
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

  // Log or update daily sleep entry
  const logDailySleep = ({ date, sleepTime, wakeTime, rating = 4, mood = 'segar', note = '' }) => {
    const duration = computeSleepDuration(sleepTime, wakeTime);
    const status = duration >= 5 ? 'Cukup' : 'Kurang';

    // Day name from date
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const d = new Date(date + 'T00:00:00');
    const dayName = isNaN(d.getDay()) ? 'Hari Ini' : dayNames[d.getDay()];

    setSleepHistory(prev => {
      const existingIdx = prev.findIndex(item => item.date === date);
      const newEntry = {
        id: existingIdx !== -1 ? prev[existingIdx].id : `sh-${Date.now()}`,
        date,
        dayName,
        sleepTime,
        wakeTime,
        duration,
        status,
        rating: Number(rating),
        mood,
        note: note.trim()
      };

      if (existingIdx !== -1) {
        const updated = [...prev];
        updated[existingIdx] = newEntry;
        return updated;
      } else {
        // Keep sorted by date
        return [...prev, newEntry].sort((a, b) => a.date.localeCompare(b.date));
      }
    });

    // If entry is today, update active sleep schedule times as well
    if (date === todayStr) {
      setSleepSchedule(prev => ({
        ...prev,
        sleepTime,
        wakeTime
      }));
    }
  };

  const deleteSleepLog = (id) => {
    setSleepHistory(prev => prev.filter(item => item.id !== id));
  };

  const toggleHolidayMode = () => {
    setSleepSchedule(prev => ({
      ...prev,
      isHolidayMode: !prev.isHolidayMode
    }));
  };

  const updateRecurringSchedule = (updatedSchedule) => {
    setSleepSchedule(prev => {
      const merged = { ...prev, ...updatedSchedule };
      // Check today's day and apply time if active
      const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const todayDay = dayNames[new Date().getDay()];
      const isWeekend = todayDay === 'Sabtu' || todayDay === 'Minggu';

      if (merged.recurringMode === 'preset') {
        const config = isWeekend ? merged.recurringPreset?.weekends : merged.recurringPreset?.weekdays;
        if (config && config.active) {
          merged.sleepTime = config.sleepTime;
          merged.wakeTime = config.wakeTime;
        }
      } else if (merged.recurringMode === 'custom') {
        const config = merged.recurringCustom?.[todayDay];
        if (config && config.active) {
          merged.sleepTime = config.sleepTime;
          merged.wakeTime = config.wakeTime;
        }
      }
      return merged;
    });
  };

  // Calculate weekly sleep debt and aggregates (based on 7-day window vs 7-hour ideal benchmark)
  const calculateSleepDebt = () => {
    const recent7 = sleepHistory.slice(-7);
    if (recent7.length === 0) {
      return {
        hours: 0,
        status: 'Optimal',
        statusColor: 'text-emerald-500',
        advice: 'Pola tidur seimbang dan tidak ada kekurangan jam istirahat.',
        cukupCount: 0,
        kurangCount: 0,
        avgHours: 0,
        avgRating: 0,
      };
    }

    const IDEAL_SLEEP = 7.0;
    let totalDebt = 0;
    let cukupCount = 0;
    let kurangCount = 0;
    let totalHours = 0;
    let totalRating = 0;

    recent7.forEach(item => {
      totalHours += item.duration;
      totalRating += (item.rating || 4);
      if (item.duration < IDEAL_SLEEP) {
        totalDebt += (IDEAL_SLEEP - item.duration);
      }
      if (item.duration >= 5) {
        cukupCount++;
      } else {
        kurangCount++;
      }
    });

    const hours = Math.round(totalDebt * 10) / 10;
    const avgHours = Math.round((totalHours / recent7.length) * 10) / 10;
    const avgRating = Math.round((totalRating / recent7.length) * 10) / 10;

    let status = 'Rendah (Aman)';
    let statusColor = 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200';
    let advice = 'Hutang tidur Anda minimal. Pertahankan jam tidur konsisten untuk menjaga stamina optimal!';

    if (hours > 6) {
      status = 'Tinggi (Waspada)';
      statusColor = 'text-red-600 bg-red-50 dark:bg-red-950/40 border-red-200';
      advice = 'Defisit tidur mingguan cukup berat. Sangat disarankan menambah 30–60 menit waktu tidur malam ini dan kurangi kafein.';
    } else if (hours > 2.5) {
      status = 'Sedang (Perlu Perhatian)';
      statusColor = 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 border-amber-200';
      advice = 'Ada beberapa hari di mana durasi tidur kurang dari standar. Jadwalkan waktu tidur 30 menit lebih awal akhir pekan ini.';
    }

    return {
      hours,
      status,
      statusColor,
      advice,
      cukupCount,
      kurangCount,
      avgHours,
      avgRating,
      totalEntries: recent7.length
    };
  };

  const sleepDebt = calculateSleepDebt();

  // 3. Water Hydration State
  const [waterData, setWaterData] = useState(() => {
    try {
      const saved = localStorage.getItem('sehatharian_water');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.date === todayStr && parsed.isUserLogged) {
          return {
            targetMl: Number(parsed.targetMl) || 2000,
            isTargetLocked: parsed.isTargetLocked ?? true,
            cupSize: Number(parsed.cupSize) || 200,
            consumedMl: Number(parsed.consumedMl) || 0,
            date: todayStr,
            logs: Array.isArray(parsed.logs) ? parsed.logs : [],
            isUserLogged: true
          };
        }
      }
    } catch (e) {
      console.error(e);
    }
    return {
      targetMl: 2000,
      isTargetLocked: true,
      cupSize: 200,
      consumedMl: 0,
      date: todayStr,
      logs: [],
      isUserLogged: false
    };
  });

  // Daily 24-hour reset: if calendar date changes, reset consumed water to 0
  useEffect(() => {
    if (waterData.date !== todayStr) {
      setWaterData(prev => ({
        ...prev,
        consumedMl: 0,
        logs: [],
        date: todayStr,
        isUserLogged: false
      }));
    }
  }, [todayStr, waterData.date]);

  useEffect(() => {
    localStorage.setItem('sehatharian_water', JSON.stringify(waterData));
  }, [waterData]);

  const saveWaterTarget = (newTarget, cupSize) => {
    const target = Math.max(500, Math.min(6000, Number(newTarget) || 2000));
    setWaterData(prev => ({
      ...prev,
      targetMl: target,
      cupSize: cupSize || prev.cupSize,
      isTargetLocked: true,
    }));
  };

  const unlockWaterTarget = () => {
    setWaterData(prev => ({
      ...prev,
      isTargetLocked: false
    }));
  };

  const logDrink = (amount) => {
    const ml = Number(amount) || waterData.cupSize || 200;
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

    // Determine time of day: Pagi, Siang, Sore, Malam
    let timeCategory = 'Pagi';
    let contextualDesc = 'Pagi Hari';

    if (hours >= 4 && hours < 9) {
      timeCategory = 'Pagi';
      contextualDesc = 'Setelah Bangun Tidur';
    } else if (hours >= 9 && hours < 11) {
      timeCategory = 'Pagi';
      contextualDesc = 'Sela Aktivitas Pagi';
    } else if (hours >= 11 && hours < 13) {
      timeCategory = 'Siang';
      contextualDesc = 'Sebelum Makan Siang';
    } else if (hours >= 13 && hours < 15) {
      timeCategory = 'Siang';
      contextualDesc = 'Setelah Makan Siang';
    } else if (hours >= 15 && hours < 18.5) {
      timeCategory = 'Sore';
      contextualDesc = 'Sela Aktivitas Sore';
    } else if (hours >= 18.5 && hours < 21) {
      timeCategory = 'Malam';
      contextualDesc = 'Sebelum Makan Malam';
    } else {
      timeCategory = 'Malam';
      contextualDesc = 'Sebelum Tidur Malam';
    }

    const newLog = {
      id: 'water-log-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      time: timeStr,
      ml,
      timeCategory,
      contextualDesc,
      label: `${contextualDesc} (${ml} ml)`,
      timestamp: Date.now()
    };

    setWaterData(prev => {
      const newConsumed = prev.consumedMl + ml;
      const updated = {
        ...prev,
        consumedMl: newConsumed,
        logs: [newLog, ...(prev.logs || [])],
        date: todayStr,
        isUserLogged: true
      };
      localStorage.setItem('sehatharian_water', JSON.stringify(updated));
      return updated;
    });

    return newLog;
  };

  const removeDrinkLog = (logId) => {
    setWaterData(prev => {
      const targetLog = (prev.logs || []).find(l => l.id === logId);
      const reducedMl = targetLog ? targetLog.ml : 0;
      const updatedLogs = (prev.logs || []).filter(l => l.id !== logId);
      const updatedConsumed = Math.max(0, prev.consumedMl - reducedMl);
      const updated = {
        ...prev,
        consumedMl: updatedConsumed,
        logs: updatedLogs,
        isUserLogged: updatedLogs.length > 0
      };
      localStorage.setItem('sehatharian_water', JSON.stringify(updated));
      return updated;
    });
  };

  const resetDailyWater = () => {
    setWaterData(prev => {
      const updated = {
        ...prev,
        consumedMl: 0,
        logs: [],
        date: todayStr,
        isUserLogged: false
      };
      localStorage.setItem('sehatharian_water', JSON.stringify(updated));
      return updated;
    });
  };

  const waterPercentage = (waterData.targetMl && waterData.targetMl > 0)
    ? Math.round((waterData.consumedMl / waterData.targetMl) * 100)
    : 0;

  const getWaterEvaluation = (consumed, target) => {
    const pct = target > 0 ? Math.round((consumed / target) * 100) : 0;
    if (consumed >= target && target > 0) {
      return {
        isAchieved: true,
        status: 'TARGET TERCAPAI! 🎉',
        badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold',
        message: `Luar biasa! Target hidrasimu sebesar ${target.toLocaleString('id-ID')} ml telah terpenuhi dengan sangat baik hari ini. Disiplinmu menjaga kecukupan cairan tubuh sangat membantumu tetap fokus, bugar, dan berenergi sepanjang hari. Pertahankan kebiasaan hebat ini!`
      };
    } else if (pct >= 50) {
      return {
        isAchieved: false,
        status: 'HAMPIR TERCAPAI',
        badgeClass: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/60 dark:text-yellow-300 font-bold',
        message: `Bagus! Hidrasi sudah mencapai ${pct}%. Tinggal ${(target - consumed).toLocaleString('id-ID')} ml lagi untuk menuntaskan target harimu. Semangat penuhi kebutuhan cairan tubuhmu!`
      };
    } else if (consumed > 0) {
      return {
        isAchieved: false,
        status: 'PENGINGAT HIDRASI',
        badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300 font-bold',
        message: `Asupan airmu baru ${consumed.toLocaleString('id-ID')} ml dari target ${target.toLocaleString('id-ID')} ml (${pct}%). Ingat untuk minum air lebih sering di sela aktivitasmu agar metabolisme tetap lancar dan terhindar dari rasa lelah atau dehidrasi!`
      };
    } else {
      return {
        isAchieved: false,
        status: 'MULAI HIDRASI HARI INI',
        badgeClass: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300 font-bold',
        message: `Hari baru telah dimulai! Total hidrasi masih 0 ml. Awali harimu dengan minum segelas air (200 ml) untuk menjaga metabolisme tubuh dan menyegarkan pikiran.`
      };
    }
  };

  const waterEvaluation = getWaterEvaluation(waterData.consumedMl, waterData.targetMl);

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

  const handleCheckIn = () => {
    if (isCheckedInToday) return false;
    const newCount = attendanceCount + 1;
    setAttendanceDate(todayStr);
    setAttendanceCount(newCount);
    localStorage.setItem('sehatharian_last_absen_date', todayStr);
    localStorage.setItem('sehatharian_absen_count', newCount.toString());
    localStorage.setItem('sehatharian_last_eval_date', todayStr);

    // If rate dropped due to absence, checking in restores 1% (capped at 100%)
    setAttendanceRate(prev => {
      const newRate = Math.min(100, prev + 1);
      localStorage.setItem('sehatharian_attendance_rate', newRate.toString());
      return newRate;
    });

    // Populate chart record for today's 24-hour cycle
    const currentAir = Number(waterData?.consumedMl) > 0 ? Number(waterData.consumedMl) : Number(waterData?.targetMl || 2000);
    const currentTidur = Number(totalSleepHours) > 0 ? Number(totalSleepHours) : 7.5;
    const currentWorkout = Number(workoutStats?.todayMinutes) > 0 ? Number(workoutStats.todayMinutes) : (currentUser?.activityGroup === 'dalam_rumah' ? 30 : 45);

    const todayRecord = {
      date: todayStr,
      air: currentAir,
      tidur: currentTidur,
      workout: currentWorkout,
      timestamp: Date.now()
    };

    setDailyAbsenRecords(prev => {
      const updated = { ...prev, [todayStr]: todayRecord };
      localStorage.setItem('sehatharian_daily_absen_records', JSON.stringify(updated));
      return updated;
    });

    return true;
  };

  // Keep today's absen record in sync with latest water, sleep, workout inputs if checked in
  useEffect(() => {
    if (isCheckedInToday) {
      const currentAir = Number(waterData?.consumedMl) > 0 ? Number(waterData.consumedMl) : Number(waterData?.targetMl || 2000);
      const currentTidur = Number(totalSleepHours) > 0 ? Number(totalSleepHours) : 7.5;
      const currentWorkout = Number(workoutStats?.todayMinutes) > 0 ? Number(workoutStats.todayMinutes) : (currentUser?.activityGroup === 'dalam_rumah' ? 30 : 45);

      setDailyAbsenRecords(prev => {
        const existing = prev[todayStr];
        if (!existing || existing.air !== currentAir || existing.tidur !== currentTidur || existing.workout !== currentWorkout) {
          const updated = {
            ...prev,
            [todayStr]: {
              date: todayStr,
              air: currentAir,
              tidur: currentTidur,
              workout: currentWorkout,
              timestamp: Date.now()
            }
          };
          localStorage.setItem('sehatharian_daily_absen_records', JSON.stringify(updated));
          return updated;
        }
        return prev;
      });
    }
  }, [isCheckedInToday, todayStr, waterData?.consumedMl, waterData?.targetMl, totalSleepHours, workoutStats?.todayMinutes, currentUser?.activityGroup]);

  // 5. Nutrition, Recipe Favorites, Calorie Needs, & Meal Reminders State
  const [favoriteRecipes, setFavoriteRecipes] = useState(() => {
    const saved = localStorage.getItem('sehatharian_favorite_recipes');
    return saved ? JSON.parse(saved) : ['r1', 'r4'];
  });

  useEffect(() => {
    localStorage.setItem('sehatharian_favorite_recipes', JSON.stringify(favoriteRecipes));
  }, [favoriteRecipes]);

  const toggleFavoriteRecipe = (recipeId) => {
    setFavoriteRecipes(prev => {
      if (prev.includes(recipeId)) {
        return prev.filter(id => id !== recipeId);
      } else {
        return [...prev, recipeId];
      }
    });
  };

  const isFavoriteRecipe = (recipeId) => favoriteRecipes.includes(recipeId);

  // Meal Reminders State
  const [mealReminders, setMealReminders] = useState(() => {
    const saved = localStorage.getItem('sehatharian_meal_reminders');
    return saved ? JSON.parse(saved) : {
      breakfast: { time: '07:00', active: true, label: 'Sarapan Pagi' },
      lunch: { time: '12:30', active: true, label: 'Makan Siang' },
      dinner: { time: '19:00', active: true, label: 'Makan Malam' },
    };
  });

  useEffect(() => {
    localStorage.setItem('sehatharian_meal_reminders', JSON.stringify(mealReminders));
  }, [mealReminders]);

  const saveMealReminders = (newReminders) => {
    setMealReminders(prev => ({
      ...prev,
      ...newReminders
    }));
  };

  // Calorie Profile State (Mifflin-St Jeor formula)
  const [calorieProfile, setCalorieProfile] = useState(() => {
    const saved = localStorage.getItem('sehatharian_calorie_profile');
    return saved ? JSON.parse(saved) : {
      gender: 'wanita',
      weight: 55, // kg
      height: 160, // cm
      age: 28, // tahun
      activityLevel: 'moderat', // 'sedentari' (1.2), 'ringan' (1.375), 'moderat' (1.55), 'sangat_aktif' (1.725)
    };
  });

  useEffect(() => {
    localStorage.setItem('sehatharian_calorie_profile', JSON.stringify(calorieProfile));
  }, [calorieProfile]);

  const updateCalorieProfile = (updated) => {
    setCalorieProfile(prev => ({ ...prev, ...updated }));
  };

  // Calculate BMR and TDEE (Daily Calorie Target)
  const calculateDailyCalories = (profile) => {
    const { gender, weight, height, age, activityLevel } = profile;
    let bmr = 10 * Number(weight || 55) + 6.25 * Number(height || 160) - 5 * Number(age || 28);
    if (gender === 'pria') {
      bmr += 5;
    } else {
      bmr -= 161;
    }

    const multipliers = {
      sedentari: 1.2,
      ringan: 1.375,
      moderat: 1.55,
      sangat_aktif: 1.725,
    };

    const factor = multipliers[activityLevel] || 1.55;
    const tdee = Math.round(bmr * factor);

    return {
      bmr: Math.round(bmr),
      tdee,
      breakfastTarget: Math.round(tdee * 0.25),
      lunchTarget: Math.round(tdee * 0.35),
      dinnerTarget: Math.round(tdee * 0.30),
      snackTarget: Math.round(tdee * 0.10),
    };
  };

  const calorieCalculations = calculateDailyCalories(calorieProfile);

  // 5. Weekly Evaluation Chart Data
  // Starts from 0 for all days, only filled if the user has completed absen within each 24-hour window
  const weeklyChartData = useMemo(() => {
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const now = new Date();
    const currentDayIdx = now.getDay(); // 0 is Sunday (Minggu)
    const sundayDate = new Date(now);
    sundayDate.setDate(now.getDate() - currentDayIdx);

    return dayNames.map((name, i) => {
      const d = new Date(sundayDate);
      d.setDate(sundayDate.getDate() + i);
      const dStr = d.toISOString().split('T')[0];

      // Check if user checked in for this 24-hour date
      const record = dailyAbsenRecords[dStr];

      if (record) {
        return {
          day: name,
          date: dStr,
          air: record.air || 0,
          tidur: record.tidur || 0,
          workout: record.workout || 0,
        };
      }

      // Default: ALL values start at 0!
      return {
        day: name,
        date: dStr,
        air: 0,
        tidur: 0,
        workout: 0,
      };
    });
  }, [dailyAbsenRecords]);

  const recent7Logs = (sleepHistory || []).slice(-7);
  const weeklySleepChartData = recent7Logs.map(item => ({
    day: item.dayName,
    date: item.date,
    durasi: item.duration,
    status: item.status,
    sleepTime: item.sleepTime,
    wakeTime: item.wakeTime,
    rating: item.rating,
    mood: item.mood,
    note: item.note,
  }));

  return (
    <HealthDataContext.Provider value={{
      // Attendance
      attendanceDate,
      attendanceCount,
      challengeDay,
      setChallengeDay,
      attendanceRate,
      setAttendanceRate,
      isCheckedInToday,
      handleCheckIn,
      dailyAbsenRecords,
      setDailyAbsenRecords,
      inactiveStats,
      dailyQuote,

      // Sleep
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
      weeklySleepChartData,

      // Water
      waterData,
      saveWaterTarget,
      unlockWaterTarget,
      logDrink,
      removeDrinkLog,
      resetDailyWater,
      waterPercentage,
      waterEvaluation,

      // Workout
      workoutStats,
      recordWorkoutSession,

      // Nutrition, Favorites, Calorie Needs, & Meal Reminders
      favoriteRecipes,
      toggleFavoriteRecipe,
      isFavoriteRecipe,
      mealReminders,
      saveMealReminders,
      calorieProfile,
      updateCalorieProfile,
      calorieCalculations,

      // Weekly Chart Data
      weeklyChartData,
    }}>
      {children}
    </HealthDataContext.Provider>
  );
};

export const useHealthData = () => useContext(HealthDataContext);
