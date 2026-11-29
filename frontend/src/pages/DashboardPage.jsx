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
        
        {/* Left Mint Container: Name, Badge, Quote & 3 Metrics */}
        <div className="lg:col-span-9 bg-[#aff4c6] dark:bg-[#16382b] text-slate-950 dark:text-emerald-100 rounded-[36px] p-7 sm:p-9 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-gliker text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                {currentUser?.username || 'Shino Moroboshi'}
              </h2>
              <span className="text-xs font-bold px-4 py-1.5 rounded-full bg-[#95eab6] dark:bg-emerald-900/60 text-slate-950 dark:text-emerald-200 uppercase tracking-wider w-fit">
                {currentUser?.ageGroup === 'lansia' ? 'KATEGORI LANSIA' : 'KATEGORI DEWASA'} • {currentUser?.activityGroup === 'dalam_rumah' ? 'DALAM RUMAH' : 'LUAR RUMAH'}
              </span>
            </div>
            
            {/* Daily Motivational Quote beneath username matching reference */}
            <p className="text-xs sm:text-sm text-slate-800 dark:text-emerald-200 mt-3 italic flex items-center gap-2 font-medium">
              <Sparkles className="w-4 h-4 text-emerald-800 dark:text-emerald-400 shrink-0" />
              <span>"{dailyQuote || 'Kesehatan adalah investasi terbaik untuk masa depanmu, mulailah dari sekarang.'}"</span>
            </p>
          </div>

          {/* 3 Metrics: Presensi, Hari Tantangan, Masyarakat Kurang Aktif */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#8ae5ab] dark:border-emerald-800/80 mt-6 text-left">
            <div>
              <div className="font-gliker text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 dark:text-white leading-none">
                {attendanceRate}%
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-emerald-200 mt-2">
                Rata-Rata Presensi
              </p>
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-emerald-400 font-medium mt-0.5 block">
                Reset tiap 3 bln
              </span>
            </div>

            <div>
              <div className="font-gliker text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 dark:text-white leading-none">
                {challengeDay}
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-emerald-200 mt-2">
                Hari Tantangan
              </p>
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-emerald-400 font-medium mt-0.5 block">
                Periode {challengeDay} hari
              </span>
            </div>

            <div>
              <div className="font-gliker text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 dark:text-white leading-none">
                {inactiveStats.percentage}
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-emerald-200 mt-2">
                {inactiveStats.label}
              </p>
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-emerald-400 font-medium mt-0.5 block truncate" title={inactiveStats.source}>
                {inactiveStats.source}
              </span>
            </div>
          </div>
        </div>

        {/* Right Dark Navy Container: Attendance Button */}
        <div className="lg:col-span-3 bg-[#131d2e] dark:bg-[#0f1927] text-white rounded-[36px] p-6 sm:p-8 flex flex-col justify-between items-center text-center shadow-xl">
          <div className="w-full flex flex-col items-center">
            <span className="inline-block px-4 py-1 rounded-full bg-[#1e2a3c] text-slate-300 text-xs font-medium font-sans mb-3">
              {todayFormatted}
            </span>
            <h3 className="font-bold text-xl text-white mt-1">Presensi Harian</h3>
            <p className="text-xs text-slate-300 mt-1">
              {isCheckedInToday ? 'Presensi hari ini telah tercatat.' : 'Catat kehadiranmu hari ini.'}
            </p>
          </div>

          <div className="w-full pt-4">
            <button
              onClick={onAbsenClick}
              disabled={isCheckedInToday}
              className={`w-full py-3.5 px-6 rounded-full font-bold text-sm tracking-wide transition-all flex items-center justify-center gap-2 ${
                isCheckedInToday
                  ? 'bg-[#384659] text-slate-200 cursor-default shadow-none'
                  : 'bg-lime-500 hover:bg-lime-400 text-slate-950 shadow-lg shadow-lime-500/25 transform hover:-translate-y-0.5 active:scale-95'
              }`}
            >
              {isCheckedInToday ? (
                <>
                  <Check className="w-4 h-4 text-lime-400 stroke-[3]" />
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-10 shadow-sm border border-slate-200/70 dark:border-navy-800">
        
        {/* Left 4 Cards (2x2 Grid using Rata1, Rata2, Rata3, Rata4 assets) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          
          {/* Card 1: Jadwal Tidur (Asset: Rata1.png) */}
          <div 
            onClick={() => navigate('/jadwal-tidur')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] aspect-[1.58/1] min-h-[185px] sm:min-h-[200px] shadow-md hover:shadow-xl hover:scale-[1.02] transition-all bg-[#182740] flex select-none"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata1.png" 
              alt="Jadwal Tidur" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side - Center Aligned matching Reference) */}
            <div className="relative z-10 w-[54%] sm:w-[52%] ml-auto h-full flex flex-col justify-between items-center text-center py-4 sm:py-5 px-1 sm:px-2 select-none">
              <div className="flex flex-col items-center">
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide">Jadwal Tidur</p>
                <div className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black text-white mt-0.5 sm:mt-1 leading-none tracking-tight">
                  80%
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-white mt-1 sm:mt-1.5">Bangun Tepat Waktu</p>
              </div>
              <p className="text-[10px] sm:text-[11px] font-semibold text-[#bef264] leading-tight text-center">
                Acuan: tidur ≥ 5 jam <br />
                (ideal 7-9 jam)
              </p>
            </div>
          </div>

          {/* Card 2: Menu Sehat (Asset: Rata2.png) */}
          <div 
            onClick={() => navigate('/resep-sehat')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] aspect-[1.58/1] min-h-[185px] sm:min-h-[200px] shadow-md hover:shadow-xl hover:scale-[1.02] transition-all bg-[#1cb356] flex select-none"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata2.png" 
              alt="Menu Sehat" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side - Center Aligned matching Reference) */}
            <div className="relative z-10 w-[54%] sm:w-[52%] ml-auto h-full flex flex-col justify-between items-center text-center py-4 sm:py-5 px-1 sm:px-2 select-none">
              <div className="flex flex-col items-center">
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide">Menu Sehat</p>
                <div className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black text-white mt-0.5 sm:mt-1 leading-none tracking-tight">
                  1226
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-white mt-1 sm:mt-1.5">KKAL Dalam Sehari</p>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-white/95 leading-tight text-center">
                Acuan: 2.000 kkal / <br />
                hari
              </p>
            </div>
          </div>

          {/* Card 3: Kadar Air (Asset: Rata3.png) */}
          <div 
            onClick={() => navigate('/target-minum')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] aspect-[1.58/1] min-h-[185px] sm:min-h-[200px] shadow-md hover:shadow-xl hover:scale-[1.02] transition-all bg-[#2a7ec7] flex select-none"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata3.png" 
              alt="Kadar Air" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side - Center Aligned matching Reference) */}
            <div className="relative z-10 w-[54%] sm:w-[52%] ml-auto h-full flex flex-col justify-between items-center text-center py-4 sm:py-5 px-1 sm:px-2 select-none">
              <div className="flex flex-col items-center">
                <p className="text-xs sm:text-sm font-bold text-white tracking-wide">Kadar Air</p>
                <div className="font-gliker text-2xl sm:text-3xl lg:text-[38px] font-black text-white mt-0.5 sm:mt-1 leading-none tracking-tight flex items-baseline justify-center gap-1">
                  <span>{waterData?.consumedMl ?? 0}</span>
                  <span className="text-lg sm:text-xl lg:text-2xl font-black">ML</span>
                </div>
                <p className="text-[11px] sm:text-xs font-medium text-white mt-1 sm:mt-1.5">Dalam Sehari</p>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-white/95 leading-tight text-center">
                Targetmu: {waterData?.targetMl || 2000} ML
              </p>
            </div>
          </div>

          {/* Card 4: Workout (Asset: Rata4.png) */}
          <div 
            onClick={() => navigate('/workout')}
            className="cursor-pointer group relative overflow-hidden rounded-[28px] sm:rounded-[32px] aspect-[1.58/1] min-h-[185px] sm:min-h-[200px] shadow-md hover:shadow-xl hover:scale-[1.02] transition-all bg-[#7ea3e8] flex select-none"
          >
            {/* Background Illustration Asset */}
            <img 
              src="/assets/dashboard/Rata4.png" 
              alt="Workout" 
              className="absolute inset-0 w-full h-full object-cover object-left group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
            />
            {/* Content Container (Right Side - Center Aligned matching Reference) */}
            <div className="relative z-10 w-[54%] sm:w-[52%] ml-auto h-full flex flex-col justify-between items-center text-center py-4 sm:py-5 px-1 sm:px-2 select-none">
              <div className="flex flex-col items-center">
                <p className="text-xs sm:text-sm font-bold text-slate-900 tracking-wide">Workout</p>
                <div className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black text-slate-950 mt-0.5 sm:mt-1 leading-none tracking-tight">
                  {workoutStats?.weeklySessions || 5}X
                </div>
                <p className="text-[11px] sm:text-xs font-semibold text-slate-800 mt-1 sm:mt-1.5">Dalam Seminggu</p>
              </div>
              <p className="text-[10px] sm:text-[11px] font-bold text-slate-900 leading-tight text-center">
                Acuan WHO: ≥150 <br />
                mnt/mgg (~5 sesi)
              </p>
            </div>
          </div>

        </div>

        {/* Right Description Text matching reference screenshot */}
        <div className="lg:col-span-5 space-y-4 sm:space-y-5">
          <h2 className="font-gliker text-3xl sm:text-4xl lg:text-[44px] font-black tracking-tight text-slate-900 dark:text-white leading-[1.12]">
            Rata-rata <br />
            <span className="text-[#7cc52b]">Setiap Hari</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed font-normal">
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
                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} domain={[0, 2400]} ticks={[0, 600, 1200, 1800, 2400]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0b1626', 
                    borderColor: 'rgba(255, 255, 255, 0.15)',
                    borderRadius: '16px',
                    color: '#fff',
                    fontSize: '12px'
                  }} 
                  cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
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
