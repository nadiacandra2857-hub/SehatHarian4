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

  // 5. Weekly Evaluation Chart Data (Recharts format, synchronized with sleepHistory)
  const recent7Logs = sleepHistory.slice(-7);
  const weeklyChartData = recent7Logs.length === 7 ? recent7Logs.map((item, idx) => {
    const airSamples = [2400, 2100, 1900, 2200, 2000, 2300, waterData.consumedMl];
    const workoutSamples = [30, 45, 25, 30, 40, 35, workoutStats.todayMinutes];
    return {
      day: item.dayName,
      date: item.date,
      air: airSamples[idx] || 2000,
      tidur: item.duration,
      workout: workoutSamples[idx] || 30,
    };
  }) : [
    { day: 'Minggu', air: 2400, tidur: 8.0, workout: 30 },
    { day: 'Senin', air: 2100, tidur: 7.5, workout: 45 },
    { day: 'Selasa', air: 1900, tidur: 6.5, workout: 25 },
    { day: 'Rabu', air: 2200, tidur: 7.0, workout: 30 },
    { day: 'Kamis', air: 2000, tidur: 8.0, workout: 40 },
    { day: 'Jum\'at', air: waterData.consumedMl, tidur: totalSleepHours, workout: workoutStats.todayMinutes },
    { day: 'Sabtu', air: 0, tidur: 0, workout: 0 },
  ];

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
      logDrink,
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
