import React, { useState, useEffect } from 'react';
import { 
  Utensils, 
  Flame, 
  Sparkles, 
  Filter, 
  Heart, 
  Bell, 
  Clock, 
  Check, 
  Tag, 
  Sliders, 
  Volume2, 
  ChevronRight, 
  Info,
  Calendar,
  User,
  Coffee,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHealthData } from '../context/HealthDataContext';
import { useNotification } from '../context/NotificationContext';
import { fetchRecipes, RECIPES_DATA } from '../services/api';
import RecipeDetailModal from '../components/common/RecipeDetailModal';

const ResepSehatPage = () => {
  const { currentUser } = useAuth();
  const { 
    favoriteRecipes, 
    toggleFavoriteRecipe, 
    isFavoriteRecipe,
    mealReminders,
    saveMealReminders,
    calorieProfile,
    updateCalorieProfile,
    calorieCalculations
  } = useHealthData();
  const { addNotification, playSoundChime } = useNotification();

  const [recipes, setRecipes] = useState(RECIPES_DATA);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  
  // Filter states
  const [activeFilter, setActiveFilter] = useState('semua'); // 'semua' | 'favorit' | 'rekomendasi' | 'dewasa' | 'lansia'
  const [costFilter, setCostFilter] = useState('semua'); // 'semua' | 'hemat' | 'sedang' | 'premium'

  // Calorie Profile Customization Modal / Toggle
  const [showCalorieModal, setShowCalorieModal] = useState(false);
  const [tempProfile, setTempProfile] = useState(calorieProfile);

  // Meal Reminders State for editing
  const [remindersState, setRemindersState] = useState(mealReminders);

  useEffect(() => {
    fetchRecipes().then((data) => {
      if (data && data.length > 0) {
        setRecipes(data);
      }
    });
  }, []);

  // Update tempProfile when context profile changes
  useEffect(() => {
    setTempProfile(calorieProfile);
  }, [calorieProfile]);

  useEffect(() => {
    setRemindersState(mealReminders);
  }, [mealReminders]);

  // Handle saving meal reminders
  const handleSaveReminders = (e) => {
    e.preventDefault();
    saveMealReminders(remindersState);
    playSoundChime('chime', 660);
    addNotification({
      type: 'success',
      title: 'Pengingat Makan Disimpan',
      message: 'Jadwal sarapan, makan siang, dan makan malam berhasil diperbarui.'
    });
  };

  // Test Meal Reminder notification
  const handleTestReminder = (label, time) => {
    playSoundChime('alarm', 587.33);
    addNotification({
      type: 'info',
      title: `Waktunya ${label}! (${time})`,
      message: `Saatnya menikmati hidangan sehat bergizi untuk menjaga energi tubuhmu.`
    });
  };

  // Handle saving calorie profile
  const handleSaveCalorieProfile = (e) => {
    e.preventDefault();
    updateCalorieProfile(tempProfile);
    setShowCalorieModal(false);
    addNotification({
      type: 'success',
      title: 'Target Kalori Diperbarui',
      message: `Target kebutuhan kalori harianmu telah dihitung ulang berdasarkan data fisik terbaru.`
    });
  };

  // Filter logic
  const filteredRecipes = recipes.filter((recipe) => {
    // 1. Cost filter
    if (costFilter !== 'semua' && recipe.costCategory !== costFilter) {
      return false;
    }

    // 2. Main category filter
    if (activeFilter === 'semua') return true;
    if (activeFilter === 'favorit') {
      return isFavoriteRecipe(recipe.id);
    }
    if (activeFilter === 'rekomendasi') {
      const matchAge = currentUser?.ageGroup === recipe.ageGroup;
      const matchAct = currentUser?.activityGroup === recipe.activityGroup;
      return matchAge && matchAct;
    }
    if (activeFilter === 'dewasa') return recipe.ageGroup === 'dewasa';
    if (activeFilter === 'lansia') return recipe.ageGroup === 'lansia';
    return true;
  });

  const getCostBadgeClass = (category) => {
    switch (category) {
      case 'hemat':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700';
      case 'premium':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border-purple-300 dark:border-purple-700';
      case 'sedang':
      default:
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300 dark:border-amber-700';
    }
  };

  return (
    <div className="space-y-8 select-none">
      
      {/* 1. Top Banner Resep Sehat (Clean image) */}
      <div className="w-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/10">
        <img 
          src="/assets/ResepSehat/BannerMakan.png" 
          alt="Banner Resep Sehat" 
          className="w-full h-auto object-cover block" 
        />
      </div>

      {/* ========================================================================= */}
      {/* FEATURE 3: Kebutuhan Kalori Harian (Calculated from Profile) */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600 dark:from-amber-900 dark:via-orange-950 dark:to-amber-950 rounded-[36px] p-6 sm:p-8 text-white shadow-xl border border-amber-300/40 dark:border-amber-700/50 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-white/20 backdrop-blur-sm">
                <Flame className="w-5 h-5 text-yellow-300" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-100">
                Kebutuhan Kalori Harian (TDEE)
              </span>
            </div>

            <div className="flex items-baseline gap-3">
              <h3 className="font-gliker text-4xl sm:text-5xl font-black text-white tracking-tight">
                {calorieCalculations.tdee.toLocaleString('id-ID')}
              </h3>
              <span className="text-xl sm:text-2xl font-bold text-amber-100 font-sans">
                kkal / hari
              </span>
            </div>

            <p className="text-xs text-amber-100/90 leading-relaxed">
              Dihitung berdasarkan rumus <strong>Mifflin-St Jeor</strong>: {calorieProfile.gender === 'wanita' ? 'Wanita' : 'Pria'}, usia {calorieProfile.age} th, BB {calorieProfile.weight} kg, TB {calorieProfile.height} cm, dan aktivitas {calorieProfile.activityLevel}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto">
            <button
              onClick={() => setShowCalorieModal(true)}
              className="px-6 py-3 rounded-full text-xs font-bold bg-white text-amber-900 hover:bg-amber-50 shadow-md transition-all flex items-center justify-center gap-2 active:scale-95 whitespace-nowrap"
            >
              <Sliders className="w-4 h-4 text-amber-700" />
              <span>Sesuaikan Profil Fisik</span>
            </button>
            <div className="text-[11px] text-amber-100/80 text-center lg:text-right">
              Basal Metabolic Rate: <strong>{calorieCalculations.bmr} kkal</strong>
            </div>
          </div>

        </div>

        {/* 4 Meal Targets Distribution Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-white/20">
          
          <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl p-3.5 text-center">
            <span className="text-[11px] text-amber-100 block font-medium">🍳 Sarapan (25%)</span>
            <span className="font-bold text-lg text-white">~{calorieCalculations.breakfastTarget}</span>
            <span className="text-[10px] text-amber-200 block">kkal</span>
          </div>

          <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl p-3.5 text-center">
            <span className="text-[11px] text-amber-100 block font-medium">🥗 Makan Siang (35%)</span>
            <span className="font-bold text-lg text-white">~{calorieCalculations.lunchTarget}</span>
            <span className="text-[10px] text-amber-200 block">kkal</span>
          </div>

          <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl p-3.5 text-center">
            <span className="text-[11px] text-amber-100 block font-medium">🍲 Makan Malam (30%)</span>
            <span className="font-bold text-lg text-white">~{calorieCalculations.dinnerTarget}</span>
            <span className="text-[10px] text-amber-200 block">kkal</span>
          </div>

          <div className="bg-white/10 dark:bg-black/20 backdrop-blur-md rounded-2xl p-3.5 text-center">
            <span className="text-[11px] text-amber-100 block font-medium">🍎 Camilan (10%)</span>
            <span className="font-bold text-lg text-white">~{calorieCalculations.snackTarget}</span>
            <span className="text-[10px] text-amber-200 block">kkal</span>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* FEATURE 4: Pengingat Waktu Makan (Sarapan, Siang, Malam) */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-8 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                Pengingat Waktu Makan
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Atur jam makan harian Anda secara fleksibel agar ritme metabolisme tubuh tetap optimal.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 flex items-center gap-1.5 w-fit">
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>Notifikasi Audio & Push Aktif</span>
          </span>
        </div>

        <form onSubmit={handleSaveReminders} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* 1. Sarapan */}
            <div className="p-5 rounded-[24px] bg-slate-50 dark:bg-navy-800/70 border border-slate-200/80 dark:border-navy-700 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
                    <Sun className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">Sarapan Pagi</h4>
                    <span className="text-[10px] text-slate-400">Energi awal hari</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={remindersState.breakfast.active}
                  onChange={(e) => setRemindersState(prev => ({
                    ...prev,
                    breakfast: { ...prev.breakfast, active: e.target.checked }
                  }))}
                  className="rounded text-amber-500 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Jam Sarapan:</label>
                <input
                  type="time"
                  value={remindersState.breakfast.time}
                  disabled={!remindersState.breakfast.active}
                  onChange={(e) => setRemindersState(prev => ({
                    ...prev,
                    breakfast: { ...prev.breakfast, time: e.target.value }
                  }))}
                  className="w-full px-3 py-2 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white disabled:opacity-50"
                />
              </div>

              <button
                type="button"
                onClick={() => handleTestReminder('Sarapan Pagi', remindersState.breakfast.time)}
                className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Uji Notifikasi Sarapan</span>
              </button>
            </div>

            {/* 2. Makan Siang */}
            <div className="p-5 rounded-[24px] bg-slate-50 dark:bg-navy-800/70 border border-slate-200/80 dark:border-navy-700 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold">
                    <Utensils className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">Makan Siang</h4>
                    <span className="text-[10px] text-slate-400">Pemberi stamina kerja</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={remindersState.lunch.active}
                  onChange={(e) => setRemindersState(prev => ({
                    ...prev,
                    lunch: { ...prev.lunch, active: e.target.checked }
                  }))}
                  className="rounded text-amber-500 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Jam Makan Siang:</label>
                <input
                  type="time"
                  value={remindersState.lunch.time}
                  disabled={!remindersState.lunch.active}
                  onChange={(e) => setRemindersState(prev => ({
                    ...prev,
                    lunch: { ...prev.lunch, time: e.target.value }
                  }))}
                  className="w-full px-3 py-2 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white disabled:opacity-50"
                />
              </div>

              <button
                type="button"
                onClick={() => handleTestReminder('Makan Siang', remindersState.lunch.time)}
                className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Uji Notifikasi Makan Siang</span>
              </button>
            </div>

            {/* 3. Makan Malam */}
            <div className="p-5 rounded-[24px] bg-slate-50 dark:bg-navy-800/70 border border-slate-200/80 dark:border-navy-700 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold">
                    <Moon className="w-4 h-4" />
                  </span>
                  <div>
                    <h4 className="font-bold text-xs text-slate-900 dark:text-white">Makan Malam</h4>
                    <span className="text-[10px] text-slate-400">Nutrisi pemulihan malam</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={remindersState.dinner.active}
                  onChange={(e) => setRemindersState(prev => ({
                    ...prev,
                    dinner: { ...prev.dinner, active: e.target.checked }
                  }))}
                  className="rounded text-amber-500 focus:ring-amber-500 w-4 h-4 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Jam Makan Malam:</label>
                <input
                  type="time"
                  value={remindersState.dinner.time}
                  disabled={!remindersState.dinner.active}
                  onChange={(e) => setRemindersState(prev => ({
                    ...prev,
                    dinner: { ...prev.dinner, time: e.target.value }
                  }))}
                  className="w-full px-3 py-2 rounded-xl text-sm font-bold bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white disabled:opacity-50"
                />
              </div>

              <button
                type="button"
                onClick={() => handleTestReminder('Makan Malam', remindersState.dinner.time)}
                className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold hover:underline flex items-center gap-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Uji Notifikasi Makan Malam</span>
              </button>
            </div>

          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-3 rounded-full text-xs font-bold bg-[#a0522d] hover:bg-[#8b4513] text-white shadow-md transition-all flex items-center gap-2 active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Jadwal Pengingat Makan</span>
            </button>
          </div>
        </form>
      </div>

      {/* ========================================================================= */}
      {/* FEATURE 1 & 2: Filter Resep (Favorit, Profil, Biaya per Porsi) */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-gliker text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Pilihan Resep Bergizi
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Menyesuaikan kebutuhan nutrisi, perkiraan biaya per porsi, dan resep favorit Anda.
            </p>
          </div>

          {/* Main Category Tabs + Resep Favorit Tab */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-full bg-white dark:bg-navy-900 shadow-sm border border-slate-200/70 dark:border-navy-800">
            <button
              onClick={() => setActiveFilter('semua')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === 'semua'
                  ? 'bg-lime-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Semua Menu ({recipes.length})
            </button>

            {/* FEATURE 1: Resep Favorit Filter Tab */}
            <button
              onClick={() => setActiveFilter('favorit')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeFilter === 'favorit'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${activeFilter === 'favorit' ? 'fill-white' : 'text-rose-500'}`} />
              <span>Resep Favorit ({favoriteRecipes.length})</span>
            </button>

            <button
              onClick={() => setActiveFilter('rekomendasi')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1 transition-all ${
                activeFilter === 'rekomendasi'
                  ? 'bg-lime-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-3 h-3 text-amber-600" />
              <span>Rekomendasi Profil</span>
            </button>
            <button
              onClick={() => setActiveFilter('dewasa')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === 'dewasa'
                  ? 'bg-lime-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Dewasa
            </button>
            <button
              onClick={() => setActiveFilter('lansia')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeFilter === 'lansia'
                  ? 'bg-lime-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              Lansia
            </button>
          </div>
        </div>

        {/* FEATURE 2: Filter Perkiraan Biaya per Porsi (Hemat, Sedang, Premium) */}
        <div className="flex items-center gap-2 flex-wrap pt-1">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1 mr-1">
            <Tag className="w-3.5 h-3.5 text-amber-500" />
            <span>Kategori Biaya:</span>
          </span>

          <button
            onClick={() => setCostFilter('semua')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
              costFilter === 'semua'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-sm'
                : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            Semua Biaya
          </button>

          <button
            onClick={() => setCostFilter('hemat')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
              costFilter === 'hemat'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
            }`}
          >
            🟢 Hemat (&lt; Rp 15rb)
          </button>

          <button
            onClick={() => setCostFilter('sedang')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
              costFilter === 'sedang'
                ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100'
            }`}
          >
            🟡 Sedang (Rp 15rb - 30rb)
          </button>

          <button
            onClick={() => setCostFilter('premium')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-all border ${
              costFilter === 'premium'
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                : 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800 hover:bg-purple-100'
            }`}
          >
            🟣 Premium (&gt; Rp 30rb)
          </button>
        </div>
      </div>

      {/* Grid of Recipe Cards */}
      {filteredRecipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredRecipes.map((recipe) => {
            const isFav = isFavoriteRecipe(recipe.id);

            return (
              <div
                key={recipe.id}
                className="bg-white dark:bg-navy-900 rounded-[32px] p-6 shadow-sm border border-slate-200/70 dark:border-navy-800 flex flex-col items-center text-center justify-between hover:shadow-xl hover:scale-105 transition-all duration-300 group relative"
              >
                {/* FEATURE 1: Heart Bookmark / Favorite Button on Card */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavoriteRecipe(recipe.id);
                    if (!isFav) {
                      addNotification({
                        type: 'success',
                        title: 'Resep Disimpan',
                        message: `${recipe.name} ditambahkan ke daftar Resep Favorit Anda.`
                      });
                    }
                  }}
                  className={`absolute top-4 right-4 p-2.5 rounded-full transition-all shadow-sm ${
                    isFav
                      ? 'bg-rose-50 text-rose-500 hover:bg-rose-100 border border-rose-200'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-rose-500 dark:bg-navy-800'
                  }`}
                  title={isFav ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>

                {/* Dish Circular Photo */}
                <div className="w-36 h-36 rounded-full overflow-hidden shadow-md border-2 border-lime-400 mb-4 bg-slate-50 flex items-center justify-center">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Dish Name */}
                <h3 className="font-gliker text-lg font-bold text-slate-900 dark:text-white leading-snug mb-1">
                  <span>{recipe.firstName || recipe.name.split(' ')[0]} </span>
                  <span className="text-[#a0522d] dark:text-[#cd853f]">
                    {recipe.lastName || recipe.name.split(' ').slice(1).join(' ')}
                  </span>
                </h3>

                {/* FEATURE 2: Perkiraan Biaya per Porsi Badge */}
                {recipe.costPerServing && (
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border mb-2 ${getCostBadgeClass(recipe.costCategory)}`}>
                    {recipe.costPerServing} • {recipe.costTier || 'Sedang'}
                  </span>
                )}

                {/* Calories badge */}
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-3">
                  {recipe.calories} kkal / porsi
                </span>

                {/* Description */}
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-5 px-1 leading-relaxed">
                  {recipe.description}
                </p>

                {/* Brown "Resep" Button per docx */}
                <button
                  onClick={() => setSelectedRecipe(recipe)}
                  className="w-full py-2.5 rounded-full font-bold text-xs bg-gradient-to-r from-[#a0522d] to-[#8b4513] text-white shadow-md hover:opacity-90 active:scale-95 transition-all"
                >
                  Lihat Resep
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty State for Favorites or Filters */
        <div className="p-12 rounded-[32px] bg-slate-50 dark:bg-navy-900/60 border border-slate-200/80 dark:border-navy-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-base text-slate-900 dark:text-white">
              Tidak Ada Resep yang Sesuai Filter
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              {activeFilter === 'favorit'
                ? 'Anda belum menyimpan resep favorit. Klik ikon hati pada kartu resep mana saja untuk menyimpannya di sini!'
                : 'Coba ubah opsi filter kategori atau perkiraan biaya per porsi di atas.'}
            </p>
          </div>
          <button
            onClick={() => {
              setActiveFilter('semua');
              setCostFilter('semua');
            }}
            className="px-5 py-2.5 rounded-full text-xs font-bold bg-[#a0522d] hover:bg-[#8b4513] text-white transition-all shadow"
          >
            Tampilkan Semua Menu
          </button>
        </div>
      )}

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

      {/* Modal Penyesuaian Profil Kalori (Mifflin-St Jeor) */}
      {showCalorieModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="bg-white dark:bg-navy-900 rounded-[32px] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-navy-800 relative space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                Sesuaikan Profil Fisik
              </h3>
              <button
                onClick={() => setShowCalorieModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Kebutuhan kalori harian (TDEE) dihitung secara ilmiah dari formula Mifflin-St Jeor berdasarkan parameter tubuh Anda.
            </p>

            <form onSubmit={handleSaveCalorieProfile} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Jenis Kelamin
                  </label>
                  <select
                    value={tempProfile.gender}
                    onChange={(e) => setTempProfile(prev => ({ ...prev, gender: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white"
                  >
                    <option value="wanita">Wanita</option>
                    <option value="pria">Pria</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Usia (tahun)
                  </label>
                  <input
                    type="number"
                    min="15"
                    max="100"
                    value={tempProfile.age}
                    onChange={(e) => setTempProfile(prev => ({ ...prev, age: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Berat Badan (kg)
                  </label>
                  <input
                    type="number"
                    min="30"
                    max="200"
                    value={tempProfile.weight}
                    onChange={(e) => setTempProfile(prev => ({ ...prev, weight: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Tinggi Badan (cm)
                  </label>
                  <input
                    type="number"
                    min="100"
                    max="230"
                    value={tempProfile.height}
                    onChange={(e) => setTempProfile(prev => ({ ...prev, height: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Tingkat Aktivitas Harian
                </label>
                <select
                  value={tempProfile.activityLevel}
                  onChange={(e) => setTempProfile(prev => ({ ...prev, activityLevel: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl text-xs font-medium bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-slate-900 dark:text-white"
                >
                  <option value="sedentari">Sedentari (Banyak duduk / Dalam Rumah - x1.2)</option>
                  <option value="ringan">Ringan (Olahraga ringan 1-3 hari/mgg - x1.375)</option>
                  <option value="moderat">Moderat (Aktif bergerak / Luar Rumah - x1.55)</option>
                  <option value="sangat_aktif">Sangat Aktif (Pekerjaan fisik berat - x1.725)</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCalorieModal(false)}
                  className="px-4 py-2 rounded-full text-xs font-semibold text-slate-500 hover:text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-xs font-bold bg-amber-500 hover:bg-amber-600 text-white shadow"
                >
                  Hitung Ulang & Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ResepSehatPage;
