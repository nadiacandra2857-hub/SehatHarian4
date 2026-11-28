import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Play, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { 
  fetchWorkouts, 
  fetchWorkoutCategories, 
  getStoredWorkouts, 
  WORKOUT_CATEGORIES_DATA, 
  WORKOUTS_DATA,
  getBannerInfo,
  getCategoryBannerImage
} from '../services/api';
import VideoWorkoutModal from '../components/common/VideoWorkoutModal';

const WorkoutPage = () => {
  const { currentUser } = useAuth();
  const location = useLocation();

  const getDefaultCategory = () => {
    if (location.state?.category) {
      return location.state.category;
    }
    if (currentUser?.ageGroup === 'lansia') {
      return 'khusus_lansia';
    }
    if (currentUser?.activityGroup === 'dalam_rumah') {
      return 'didalam_rumah';
    }
    return 'diluar_rumah';
  };

  const [categories, setCategories] = useState(WORKOUT_CATEGORIES_DATA);
  const [exercises, setExercises] = useState(() => getStoredWorkouts());
  const [activeCategory, setActiveCategory] = useState(getDefaultCategory());
  const [activeExercise, setActiveExercise] = useState(null);

  useEffect(() => {
    const loadDynamicData = async () => {
      try {
        const [cats, wks] = await Promise.all([
          fetchWorkoutCategories(),
          fetchWorkouts()
        ]);
        if (cats && cats.length > 0) {
          setCategories(cats);
        }
        if (wks && wks.length > 0) {
          setExercises(wks);
        }
      } catch (e) {
        console.error(e);
      }
    };
    loadDynamicData();
  }, []);

  // Recommended category badge
  const recommendedCategory = currentUser?.ageGroup === 'lansia'
    ? 'khusus_lansia'
    : currentUser?.activityGroup === 'dalam_rumah'
      ? 'didalam_rumah'
      : 'diluar_rumah';

  // Filter exercises
  const filteredExercises = exercises.filter(ex => ex.category === activeCategory);

  return (
    <div className="space-y-8 select-none">
      
      {/* 1. Top Banner Workout */}
      <div className="w-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/10">
        <img 
          src="/assets/Workout/BannerWorkout.png" 
          alt="Banner Workout" 
          className="w-full h-auto object-cover block" 
        />
      </div>

      {/* 2. Category Cards / Tabs (Desain Banner Kecil dengan foto lansia, DalamRumah, LuarRumah) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const catId = cat.slug || cat.id;
          const isSelected = activeCategory === catId;
          const isRecommended = recommendedCategory === catId;
          const bannerInfo = getBannerInfo(cat);
          const bannerImage = getCategoryBannerImage(cat);

          return (
            <div
              key={catId}
              onClick={() => setActiveCategory(catId)}
              className={`group relative cursor-pointer overflow-hidden rounded-[28px] sm:rounded-[32px] p-5 sm:p-6 min-h-[145px] sm:min-h-[160px] flex items-center justify-between transition-all duration-300 shadow-md bg-[#bef264] text-slate-950 ${
                isSelected 
                  ? 'ring-4 ring-slate-950/40 scale-[1.02] shadow-xl' 
                  : 'opacity-95 hover:opacity-100 hover:scale-[1.01] hover:shadow-lg'
              }`}
            >
              <div className="relative z-10 select-none flex flex-col justify-center max-w-[55%]">
                {isRecommended && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-slate-950 text-white px-2.5 py-0.5 rounded-full mb-1.5 w-fit shadow-sm">
                    <Sparkles className="w-2.5 h-2.5 text-lime-400" />
                    Rekomendasi
                  </span>
                )}
                {!cat.isDefault && (
                  <span className="inline-block text-[9px] font-extrabold uppercase bg-emerald-700 text-white px-2 py-0.5 rounded-full mb-1 w-fit">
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

              {/* Right Side Photo with seamless gradient fade into lime background */}
              <div className="absolute right-0 top-0 bottom-0 w-[55%] sm:w-[50%] overflow-hidden pointer-events-none">
                <img 
                  src={bannerImage} 
                  alt={cat.name || cat.title} 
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

      {/* 3. Grid of Exercise Cards */}
      <div>
        <h2 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white mb-4">
          Daftar Gerakan ({filteredExercises.length})
        </h2>

        {filteredExercises.length === 0 ? (
          <div className="p-10 rounded-[28px] bg-white dark:bg-navy-900 border border-slate-200/70 dark:border-navy-800 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Belum ada gerakan latihan untuk kategori ini. Admin dapat menambahkannya melalui <strong className="text-lime-500">Panel Admin &gt; Gerakan Workout</strong>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredExercises.map((ex) => (
              <div
                key={ex.id}
                className="bg-white dark:bg-navy-900 rounded-[28px] p-4 shadow-sm border border-slate-200/70 dark:border-navy-800 flex flex-col justify-between hover:shadow-xl hover:scale-[1.02] transition-all group"
              >
                {/* Exercise Video / Thumbnail */}
                <div className="relative rounded-2xl overflow-hidden bg-slate-950 aspect-video mb-3 flex items-center justify-center shadow-inner">
                  <video
                    src={ex.video}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    muted
                    playsInline
                    onMouseOver={(e) => e.target.play().catch(() => {})}
                    onMouseOut={(e) => {
                      e.target.pause();
                      e.target.currentTime = 0;
                    }}
                  />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-mono text-white">
                    {ex.formattedDuration || `00:${ex.duration}`}
                  </span>
                </div>

                {/* Title & Muscle */}
                <div className="text-center mb-4">
                  <h4 className="font-bold text-base text-slate-900 dark:text-white">
                    {ex.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Target: {ex.targetMuscle}
                  </p>
                </div>

                {/* White rounded "Mulai" button matching mockup */}
                <button
                  onClick={() => setActiveExercise(ex)}
                  className="w-full py-2.5 rounded-full font-bold text-xs bg-slate-100 hover:bg-lime-500 hover:text-slate-950 dark:bg-navy-800 dark:hover:bg-lime-500 dark:hover:text-slate-950 text-slate-800 dark:text-slate-200 shadow-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>MULAI</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Video Workout Modal Player (locked non-closable until timer completes) */}
      {activeExercise && (
        <VideoWorkoutModal
          exercise={activeExercise}
          allExercises={filteredExercises}
          onFinish={() => setActiveExercise(null)}
        />
      )}

    </div>
  );
};

export default WorkoutPage;
