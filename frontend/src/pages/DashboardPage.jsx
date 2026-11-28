import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Check, 
  ArrowRight, 
  Clock, 
  Utensils, 
  Droplet, 
  Dumbbell, 
  ChevronRight, 
  Info,
  Sparkles,
  TrendingUp,
  Activity
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { useHealthData } from '../context/HealthDataContext';
import { 
  RECIPES_DATA, 
  WORKOUT_CATEGORIES_DATA, 
  fetchRecipes, 
  fetchWorkoutCategories,
  getBannerInfo,
  getCategoryBannerImage
} from '../services/api';
import LiquidBanner from '../components/common/LiquidBanner';
import RecipeDetailModal from '../components/common/RecipeDetailModal';

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const [categories, setCategories] = useState(WORKOUT_CATEGORIES_DATA);
  const [recipesList, setRecipesList] = useState(RECIPES_DATA);

  useEffect(() => {
    fetchWorkoutCategories().then(cats => {
      if (cats && cats.length > 0) setCategories(cats);
    });
    fetchRecipes().then(recs => {
      if (recs && recs.length > 0) setRecipesList(recs);
    });
  }, []);
  const { 
    attendanceCount, 
    challengeDay, 
    attendanceRate, 
    isCheckedInToday, 
    handleCheckIn,
    inactiveStats,
    dailyQuote,
    totalSleepHours,
    waterData,
    workoutStats,
    weeklyChartData
  } = useHealthData();

  const navigate = useNavigate();
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const onAbsenClick = () => {
    const success = handleCheckIn();
    if (success) {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.4 }
        });
      } catch (e) {}
    }
  };

  // Filter 4 recommended recipes for Dashboard based on user profile per docx
  const recommendedRecipes = recipesList.filter(r => {
    if (currentUser?.ageGroup === 'lansia') {
      return r.ageGroup === 'lansia';
    }
    return r.ageGroup === 'dewasa';
  }).slice(0, 4);

  // Fallback to 4 recipes if less
  const displayRecipes = recommendedRecipes.length >= 4 
    ? recommendedRecipes 
    : recipesList.slice(0, 4);

  // Formatted date today e.g. 27-11-2026
  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).replace(/\//g, '-');

  return (
    <div className="space-y-8 select-none">
      
      {/* 1. Top Hero Banner with Liquid Water Mixing Animation */}
      <LiquidBanner className="min-h-[260px] sm:min-h-[290px] p-6 sm:p-10 flex items-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">
          {/* Athlete Cutout from Banner1.jpg */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="relative">
              <div className="absolute inset-0 bg-lime-500/20 rounded-full blur-xl scale-95" />
              <img 
                src="/assets/dashboard/Banner1.jpg" 
                alt="Athletes" 
                className="relative w-56 sm:w-64 rounded-3xl object-cover shadow-2xl border-2 border-white/20"
              />
            </div>
          </div>

          {/* Heading & Subtitle */}
          <div className="md:col-span-8 text-white space-y-3 text-center md:text-left">
            <h1 className="font-gliker text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              <span className="text-lime-400">Selamat Datang</span> <br />
              di platform SehatHarian
            </h1>
            <p className="text-slate-200 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
              Yuk, mulai langkah sehatmu hari ini. Satu kebiasaan kecil sudah cukup untuk memulai!
            </p>
          </div>
        </div>
      </LiquidBanner>

      {/* 2. User Status & Attendance Card matching Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Lime Container: Name, Quote & 3 Metrics */}
        <div className="lg:col-span-9 bg-[#bbf7d0] dark:bg-[#16382b] text-slate-900 dark:text-emerald-100 rounded-[32px] p-6 sm:p-8 flex flex-col justify-between shadow-sm border border-emerald-200/80 dark:border-emerald-800">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h2 className="font-gliker text-3xl sm:text-4xl font-bold text-slate-950 dark:text-white">
                {currentUser?.username || 'Nadia Candra'}
              </h2>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-300/60 dark:bg-emerald-900/60 text-slate-900 dark:text-emerald-200 uppercase tracking-wider w-fit">
                {currentUser?.ageGroup === 'lansia' ? 'Kategori Lansia' : 'Kategori Dewasa'} &bull; {currentUser?.activityGroup === 'luar_rumah' ? 'Luar Rumah' : 'Dalam Rumah'}
              </span>
            </div>
            
            {/* Daily Motivational Quote beneath username per docx */}
            <p className="text-xs sm:text-sm text-slate-700 dark:text-emerald-200/90 mt-2 italic flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <span>"{dailyQuote}"</span>
            </p>
          </div>

          {/* 3 Metrics: Presensi, Hari Tantangan, Masyarakat Kurang Aktif */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-emerald-300/60 dark:border-emerald-800/80 mt-6 text-center sm:text-left">
            <div>
              <div className="font-gliker text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
                {attendanceRate}%
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-emerald-300">
                Rata-Rata Presensi
              </p>
              <span className="text-[10px] text-slate-500 dark:text-emerald-400/80 block">
                Reset tiap 3 bln
              </span>
            </div>

            <div>
              <div className="font-gliker text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
                {challengeDay}
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-emerald-300">
                Hari Tantangan
              </p>
              <span className="text-[10px] text-slate-500 dark:text-emerald-400/80 block">
                Periode 90 hari
              </span>
            </div>

            <div>
              <div className="font-gliker text-3xl sm:text-4xl font-black text-slate-950 dark:text-white">
                {inactiveStats.percentage}
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-emerald-300">
                {inactiveStats.label}
              </p>
              <span className="text-[10px] text-slate-500 dark:text-emerald-400/80 block truncate" title={inactiveStats.source}>
                {inactiveStats.source}
              </span>
            </div>
          </div>
        </div>

        {/* Right Dark Navy Container: Attendance Button */}
        <div className="lg:col-span-3 bg-gradient-to-br from-[#101e33] to-[#152a46] text-white rounded-[32px] p-6 sm:p-8 flex flex-col justify-between items-center text-center shadow-xl border border-white/10">
          <div className="w-full">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-slate-300 text-xs font-mono mb-3">
              {todayFormatted}
            </span>
            <h3 className="font-bold text-lg text-white">Presensi Harian</h3>
            <p className="text-xs text-slate-300 mt-1">
              {isCheckedInToday ? 'Presensi hari ini telah tercatat.' : 'Catat kehadiranmu hari ini.'}
            </p>
          </div>

          <div className="w-full pt-4">
            <button
              onClick={onAbsenClick}
              disabled={isCheckedInToday}
              className={`w-full py-4 rounded-full font-bold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 ${
                isCheckedInToday
                  ? 'bg-white/20 text-slate-300 cursor-not-allowed shadow-none'
                  : 'bg-lime-500 hover:bg-lime-400 text-slate-950 shadow-lime-500/30 transform hover:-translate-y-0.5 active:scale-95'
              }`}
            >
              {isCheckedInToday ? (
                <>
                  <Check className="w-4 h-4 text-lime-400" />
                  <span>Sudah Absen</span>
                </>
              ) : (
                <span>Absen Hari ini</span>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* 3. Section "Rata-rata Setiap Hari" (4 Cards + Detailed Description) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-10 shadow-sm border border-slate-200/70 dark:border-navy-800">
        
        {/* Left 4 Cards (2x2 Grid using Rata1, Rata2, Rata3, Rata4 assets) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          
          {/* Card 1: Jadwal Tidur (Asset: Rata1.png) */}
          <div 
            onClick={() => navigate('/jadwal-tidur')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] min-h-[190px] sm:min-h-[210px] shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all bg-[#12243e] flex flex-col justify-between border border-white/5"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata1.png" 
              alt="Jadwal Tidur" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side) */}
            <div className="relative z-10 h-full flex flex-col justify-between pl-[40%] sm:pl-[44%] pr-4 sm:pr-6 py-5 sm:py-6 select-none">
              <div>
                <p className="text-xs sm:text-sm font-bold text-white/95 drop-shadow-sm">Jadwal Tidur</p>
                <div className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black text-white mt-1 leading-none tracking-tight drop-shadow-md">
                  80%
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-slate-200 mt-1.5 drop-shadow-sm">Bangun Tepat Waktu</p>
              </div>
              <p className="text-[10px] sm:text-xs font-semibold text-[#a3e635] mt-3 drop-shadow-sm">
                Acuan: tidur ≥ 5 jam (ideal 7-9 jam)
              </p>
            </div>
          </div>

          {/* Card 2: Menu Sehat (Asset: Rata2.png) */}
          <div 
            onClick={() => navigate('/resep-sehat')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] min-h-[190px] sm:min-h-[210px] shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all bg-[#1cb356] flex flex-col justify-between border border-white/5"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata2.png" 
              alt="Menu Sehat" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side) */}
            <div className="relative z-10 h-full flex flex-col justify-between pl-[42%] sm:pl-[46%] pr-4 sm:pr-6 py-5 sm:py-6 select-none">
              <div>
                <p className="text-xs sm:text-sm font-bold text-white/95 drop-shadow-sm">Menu Sehat</p>
                <div className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black text-white mt-1 leading-none tracking-tight drop-shadow-md">
                  1226
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-white/90 mt-1.5 drop-shadow-sm">KKAL Dalam Sehari</p>
              </div>
              <p className="text-[10px] sm:text-xs font-semibold text-emerald-100 mt-3 drop-shadow-sm">
                Acuan: ~2.000 kkal / hari
              </p>
            </div>
          </div>

          {/* Card 3: Kadar Air (Asset: Rata3.png) */}
          <div 
            onClick={() => navigate('/target-minum')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] min-h-[190px] sm:min-h-[210px] shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all bg-[#0284c7] flex flex-col justify-between border border-white/5"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata3.png" 
              alt="Kadar Air" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side) */}
            <div className="relative z-10 h-full flex flex-col justify-between pl-[40%] sm:pl-[44%] pr-4 sm:pr-6 py-5 sm:py-6 select-none">
              <div>
                <p className="text-xs sm:text-sm font-bold text-white/95 drop-shadow-sm">Kadar Air</p>
                <div className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black text-white mt-1 leading-none tracking-tight drop-shadow-md flex items-baseline gap-1.5">
                  <span>{waterData?.consumedMl || 1200}</span>
                  <span className="text-xl sm:text-2xl font-extrabold tracking-normal">ML</span>
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-sky-100 mt-1.5 drop-shadow-sm">Dalam Sehari</p>
              </div>
              <p className="text-[10px] sm:text-xs font-semibold text-sky-100 mt-3 drop-shadow-sm">
                Targetmu: {waterData?.targetMl || 2000} ML
              </p>
            </div>
          </div>

          {/* Card 4: Workout (Asset: Rata4.png) */}
          <div 
            onClick={() => navigate('/workout')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] min-h-[190px] sm:min-h-[210px] shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all bg-[#7ea3e8] flex flex-col justify-between border border-white/5"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata4.png" 
              alt="Workout" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side) */}
            <div className="relative z-10 h-full flex flex-col justify-between pl-[46%] sm:pl-[50%] pr-4 sm:pr-6 py-5 sm:py-6 select-none">
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 drop-shadow-xs">Workout</p>
                <div className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 mt-1 leading-none tracking-tight">
                  {workoutStats?.weeklySessions || 5}X
                </div>
                <p className="text-[11px] sm:text-xs font-semibold text-slate-800 mt-1.5">Dalam Seminggu</p>
              </div>
              <p className="text-[10px] sm:text-xs font-bold text-slate-900 mt-3">
                Acuan WHO: ≥150 mnt/mgg (~5 sesi)
              </p>
            </div>
          </div>

        </div>

        {/* Right Description Text matching docx specifications */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-gliker text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Rata-rata <br />
            <span className="text-lime-500">Setiap Hari</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            Kebiasaan kecil yang dilakukan setiap hari membentuk tubuh yang lebih sehat. Tidur yang cukup menjaga energi dan konsentrasi, menu bergizi memenuhi kebutuhan kalori harian, air putih yang cukup menjaga tubuh tetap terhidrasi, dan workout rutin membuat tubuh lebih bugar. Mulailah langkah sehatmu dengan kebiasaan baik setiap hari, lalu pantau perkembanganmu pada setiap kartu.
          </p>
        </div>

      </div>

      {/* 4. Section "Berbagai Workout" matching reference */}
      <div className="bg-[#101f33] dark:bg-navy-900 text-white rounded-[36px] p-6 sm:p-8 shadow-xl border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-gliker text-2xl sm:text-3xl font-bold tracking-tight">
            Berbagai Workout
          </h2>
          <Link
            to="/workout"
            className="text-xs font-bold text-lime-400 hover:text-lime-300 flex items-center gap-1.5 transition-colors"
          >
            <span>Buka Semua Gerakan</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {categories.map((cat) => {
            const catId = cat.slug || cat.id;
            const bannerInfo = getBannerInfo(cat);
            const bannerImage = getCategoryBannerImage(cat);

            return (
              <div
                key={catId}
                onClick={() => navigate('/workout', { state: { category: catId } })}
                className="group relative cursor-pointer overflow-hidden rounded-[28px] sm:rounded-[32px] bg-[#bef264] text-slate-950 p-6 min-h-[155px] flex items-center justify-between shadow-lg hover:scale-105 transition-all duration-300"
              >
                <div className="relative z-10 select-none flex flex-col justify-center max-w-[55%]">
                  {!cat.isDefault && (
                    <span className="inline-block text-[9px] font-extrabold uppercase bg-slate-950 text-white px-2 py-0.5 rounded-full mb-1 w-fit">
                      Kategori Baru
                    </span>
                  )}
                  <div className="font-gliker font-black leading-[1.08] tracking-tight text-slate-950">
                    <span className="text-xl sm:text-2xl lg:text-[28px] block">
                      {bannerInfo.top}
                    </span>
                    <span className="text-xl sm:text-2xl lg:text-[28px] text-[#ea580c] block drop-shadow-sm">
                      {bannerInfo.highlight}
                    </span>
                    {bannerInfo.bottom && (
                      <span className="text-xl sm:text-2xl lg:text-[28px] block">
                        {bannerInfo.bottom}
                      </span>
                    )}
                  </div>
                </div>

                <div className="absolute right-0 top-0 bottom-0 w-[55%] sm:w-[50%] overflow-hidden pointer-events-none">
                  <img 
                    src={bannerImage} 
                    alt={cat.name} 
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to right, #bef264 0%, rgba(190, 242, 100, 0.8) 25%, rgba(190, 242, 100, 0.15) 65%, transparent 100%)'
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. Section "Pilihan Sehat" (4 Recipe Cards with Brown Resep Button) */}
      <div className="bg-[#101f33] dark:bg-navy-900 text-white rounded-[36px] p-6 sm:p-8 shadow-xl border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-gliker text-2xl sm:text-3xl font-bold tracking-tight">
            Pilihan Sehat
          </h2>
          <Link
            to="/resep-sehat"
            className="text-xs font-bold text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
          >
            <span>Selengkapnya &gt;&gt;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayRecipes.map((recipe) => (
            <div 
              key={recipe.id}
              className="bg-white text-slate-900 rounded-[28px] p-5 flex flex-col items-center text-center shadow-lg hover:scale-105 transition-all duration-300"
            >
              <div className="w-28 h-28 rounded-full overflow-hidden shadow-md border-2 border-lime-400 mb-4">
                <img 
                  src={recipe.image} 
                  alt={recipe.name} 
                  className="w-full h-full object-cover" 
                />
              </div>

              <h4 className="font-bold text-base text-slate-900 mb-1">
                <span>{recipe.firstName} </span>
                <span className="text-[#a0522d]">{recipe.lastName}</span>
              </h4>
              <span className="text-[11px] text-slate-500 mb-4">
                {recipe.calories} kkal
              </span>

              {/* Brown "Resep" Button per docx */}
              <button
                onClick={() => setSelectedRecipe(recipe)}
                className="w-full py-2.5 rounded-full font-bold text-xs bg-gradient-to-r from-[#a0522d] to-[#8b4513] text-white shadow-md hover:opacity-90 active:scale-95 transition-all"
              >
                Resep
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Section "Evaluasi per-Minggu" with Recharts & Automated Note */}
      <div className="space-y-4">
        <div className="text-center">
          <h2 className="font-gliker text-3xl font-bold text-slate-900 dark:text-white">
            Evaluasi per-Minggu
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Grafik konsistensi mingguan memadukan asupan air, durasi tidur, dan waktu workout.
          </p>
        </div>

        {/* Recharts Bar Chart Container */}
        <div className="bg-[#101f33] dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-xl border border-white/10 text-white">
          <div className="h-72 sm:h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyChartData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.08)" />
                <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0b1626', 
                    borderColor: 'rgba(255, 255, 255, 0.15)',
                    borderRadius: '16px',
                    color: '#fff',
                    fontSize: '12px'
                  }} 
                />
                <Legend 
                  verticalAlign="top" 
                  align="right"
                  wrapperStyle={{ paddingBottom: '20px', fontSize: '12px' }}
                />
                <Bar 
                  dataKey="air" 
                  name="Air Diminum (ml)" 
                  fill="#a3e635" 
                  radius={[8, 8, 0, 0]} 
                />
                <Bar 
                  dataKey="tidur" 
                  name="Total Tidur (jam x100)" 
                  fill="#f59e0b" 
                  radius={[8, 8, 0, 0]} 
                />
                <Bar 
                  dataKey="workout" 
                  name="Waktu Workout (menit x10)" 
                  fill="#38bdf8" 
                  radius={[8, 8, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Catatan Box with Evaluasi, Solusi & Motivasi per docx */}
        <div className="bg-white dark:bg-navy-900 rounded-[28px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-3">
          <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-lime-500" />
            <span>Catatan Evaluasi Mingguan :</span>
          </h3>

          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-2 leading-relaxed">
            <p>
              Selama satu minggu menjalani pola hidup sehat secara konsisten, terdapat perubahan positif yang mulai dirasakan. Pola tidur menjadi lebih teratur ({totalSleepHours} jam semalam) sehingga tubuh terasa lebih segar saat bangun pagi.
            </p>
            <p>
              Asupan cairan harianmu ({waterData.consumedMl} ml dari target {waterData.targetMl} ml) membantu menjaga metabolisme tubuh dan fokus belajar/bekerja tetap prima.
            </p>
            {totalSleepHours < 5 && (
              <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs">
                <strong>Rekomendasi Pola Tidur:</strong> Durasi tidurmu tercatat kurang dari 5 jam. Sangat disarankan tidur 30 menit lebih awal malam ini untuk mencegah kelelahan berlebih.
              </div>
            )}
            <p className="text-lime-700 dark:text-lime-400 font-semibold pt-1">
              &ldquo;Konsistensi kecil hari ini adalah investasi kesehatan jangka panjangmu. Pertahankan dan nikmati setiap prosesnya!&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Recipe Detail Modal if a recipe is clicked */}
      {selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

    </div>
  );
};

export default DashboardPage;
