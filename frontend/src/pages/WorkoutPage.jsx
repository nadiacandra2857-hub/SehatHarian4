import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Play, Sparkles, CheckCircle, Flame, Dumbbell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchWorkouts, fetchWorkoutCategories, WORKOUT_CATEGORIES_DATA, WORKOUTS_DATA } from '../services/api';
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
  const [exercises, setExercises] = useState(WORKOUTS_DATA);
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

      {/* 2. Category Cards / Tabs (Dynamically rendered including newly added custom types!) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const catId = cat.slug || cat.id;
          const isSelected = activeCategory === catId;
          const isRecommended = recommendedCategory === catId;

          return (
            <div
              key={catId}
              onClick={() => setActiveCategory(catId)}
              className={`relative cursor-pointer overflow-hidden rounded-[26px] p-5 flex items-center justify-between transition-all duration-300 shadow-md ${
                isSelected 
                  ? 'bg-lime-400 text-slate-950 ring-4 ring-lime-500/40 scale-[1.02] shadow-xl' 
                  : 'bg-lime-200/70 hover:bg-lime-300/80 text-slate-900 dark:bg-navy-900 dark:text-white dark:hover:bg-navy-800'
              }`}
            >
              <div>
                {isRecommended && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-slate-950 text-white dark:bg-lime-400 dark:text-slate-950 px-2 py-0.5 rounded-full mb-1">
                    <Sparkles className="w-2.5 h-2.5" />
                    Rekomendasi untukmu
                  </span>
                )}
                {!cat.isDefault && (
                  <span className="inline-block text-[9px] font-extrabold uppercase bg-emerald-600 text-white px-2 py-0.5 rounded-full mb-1">
                    Kategori Baru
                  </span>
                )}
                <h3 className="font-gliker text-lg font-black tracking-tight leading-snug">
                  {cat.cardTitle || cat.name}
                </h3>
                <p className="text-[11px] opacity-80 mt-0.5">
                  {cat.description || (catId === 'khusus_lansia' ? 'Gerakan Sendi Lembut' : 'Latihan Kardio & Beban')}
                </p>
              </div>

              <img 
                src={cat.image || cat.img || '/assets/dashboard/work1.png'} 
                alt={cat.name || cat.title} 
                className="w-16 h-16 object-contain drop-shadow" 
              />
            </div>
          );
        })}
      </div>

      {/* 3. Daily Workout Challenge banner */}
      <div className="bg-white dark:bg-navy-900 rounded-[28px] p-5 sm:p-6 shadow-sm border border-slate-200/70 dark:border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-lime-100 dark:bg-lime-950/40 text-lime-600 dark:text-lime-400 flex items-center justify-center shrink-0">
            <Dumbbell className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-lime-600 dark:text-lime-400 uppercase tracking-wider">
              Tantangan Harian Aktif
            </span>
            <h4 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
              Selesaikan 1 sesi workout ({activeCategory === 'khusus_lansia' ? 'Peregangan Lansia' : 'Latihan Terukur'})
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Video akan terkunci hingga timer habis untuk memastikan gerakan dilakukan optimal.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            if (filteredExercises.length > 0) {
              setActiveExercise(filteredExercises[0]);
            }
          }}
          className="px-6 py-3 rounded-full font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white dark:bg-lime-500 dark:hover:bg-lime-400 dark:text-slate-950 transition-all shadow-md shrink-0"
        >
          Mulai Tantangan Sekarang
        </button>
      </div>

      {/* 4. Grid of Exercise Cards */}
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
