import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Dumbbell, 
  Play, 
  Check, 
  AlertCircle, 
  Filter, 
  Search, 
  Clock, 
  Flame, 
  X,
  Video
} from 'lucide-react';
import { 
  fetchWorkouts, 
  fetchWorkoutCategories, 
  createWorkout, 
  updateWorkout, 
  deleteWorkout 
} from '../../services/api';

const PRESET_VIDEOS = [
  { label: 'Sumo Squat (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4' },
  { label: 'Push Up (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Push_Up.mp4' },
  { label: 'Sit Up (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Sit_Up.mp4' },
  { label: 'Bicycle Kick (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Bycycle_Kick.mp4' },
  { label: 'Flutter Kicks (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Flutter_kicks.mp4' },
  { label: 'Mountain Climbers (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Mountain_Climbers.mp4' },
  { label: 'Jumping Jacks (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Jumping_Jacks.mp4' },
  { label: 'Tricep Dip (Dalam Rumah)', path: '/assets/Workout/DatasetAktivitas/DalamRumah/Tricep_Dip.mp4' },
  { label: 'Jalan Kaki Cepat (Luar Rumah)', path: '/assets/Workout/DatasetAktivitas/LuarRumah/Jalan_Kaki.mp4' },
  { label: 'Jogging Ringan (Luar Rumah)', path: '/assets/Workout/DatasetAktivitas/LuarRumah/Jogging.mp4' },
  { label: 'Lompat Jongkok (Luar Rumah)', path: '/assets/Workout/DatasetAktivitas/LuarRumah/Lompat_Jongkok.mp4' },
  { label: 'Outdoor Jumping Jacks (Luar Rumah)', path: '/assets/Workout/DatasetAktivitas/LuarRumah/Jumping_Jacks.mp4' },
  { label: 'Outdoor Push Up (Luar Rumah)', path: '/assets/Workout/DatasetAktivitas/LuarRumah/Push_Up.mp4' },
  { label: 'Sit Up V-Hold (Luar Rumah)', path: '/assets/Workout/DatasetAktivitas/LuarRumah/Sit_UpV.mp4' },
];

const AdminWorkoutsTab = () => {
  const [workouts, setWorkouts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('semua');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);
  const [previewVideoUrl, setPreviewVideoUrl] = useState(null);
  
  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState('didalam_rumah');
  const [duration, setDuration] = useState(45);
  const [targetMuscle, setTargetMuscle] = useState('');
  const [video, setVideo] = useState('/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4');
  const [customVideoUrl, setCustomVideoUrl] = useState('');
  const [ageGroup, setAgeGroup] = useState('dewasa');
  const [thumbnail, setThumbnail] = useState('/assets/dashboard/work1.png');

  // Feedback
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [cats, wks] = await Promise.all([
        fetchWorkoutCategories(),
        fetchWorkouts()
      ]);
      setCategories(cats);
      setWorkouts(wks);
      if (cats.length > 0 && !category) {
        setCategory(cats[0].slug);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openAddModal = () => {
    setEditingWorkout(null);
    setName('');
    setCategory(categories[0]?.slug || 'didalam_rumah');
    setDuration(45);
    setTargetMuscle('Paha, Dada, atau Otot Inti');
    setVideo(PRESET_VIDEOS[0]?.path || '/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4');
    setCustomVideoUrl('');
    setAgeGroup('dewasa');
    setThumbnail('/assets/dashboard/work1.png');
    setFeedback({ type: '', text: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (w) => {
    setEditingWorkout(w);
    setName(w.name);
    setCategory(w.category);
    setDuration(w.duration || 45);
    setTargetMuscle(w.targetMuscle || '');
    setVideo(w.video);
    setCustomVideoUrl('');
    setAgeGroup(w.ageGroup || 'dewasa');
    setThumbnail(w.thumbnail || '/assets/dashboard/work1.png');
    setFeedback({ type: '', text: '' });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setFeedback({ type: 'error', text: 'Nama gerakan workout wajib diisi' });
      return;
    }

    const matchedCat = categories.find(c => c.slug === category);
    const categoryLabel = matchedCat ? matchedCat.name : category;
    const finalVideo = customVideoUrl.trim() ? customVideoUrl.trim() : video;

    try {
      if (editingWorkout) {
        await updateWorkout(editingWorkout.id, {
          name: name.trim(),
          category,
          categoryLabel,
          duration: Number(duration),
          targetMuscle: targetMuscle.trim(),
          video: finalVideo,
          thumbnail,
          ageGroup,
        });
        setFeedback({ type: 'success', text: 'Gerakan workout berhasil diperbarui!' });
      } else {
        await createWorkout({
          name: name.trim(),
          category,
          categoryLabel,
          duration: Number(duration),
          targetMuscle: targetMuscle.trim(),
          video: finalVideo,
          thumbnail,
          ageGroup,
        });
        setFeedback({ type: 'success', text: 'Gerakan workout baru berhasil ditambahkan!' });
      }

      await loadData();
      setTimeout(() => {
        setIsModalOpen(false);
        setFeedback({ type: '', text: '' });
      }, 900);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan workout' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteWorkout(id);
      setDeleteConfirmId(null);
      await loadData();
    } catch (err) {
      alert(err.message || 'Gagal menghapus gerakan workout');
    }
  };

  // Filtered Workouts
  const filteredWorkouts = workouts.filter((w) => {
    const matchCat = activeCategoryFilter === 'semua' || w.category === activeCategoryFilter;
    const matchSearch = !searchQuery.trim() || 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (w.targetMuscle && w.targetMuscle.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-navy-900 p-6 rounded-[28px] border border-slate-200/70 dark:border-navy-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-lime-100 dark:bg-lime-950/60 text-lime-600 dark:text-lime-400">
              <Dumbbell className="w-5 h-5" />
            </span>
            <h2 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white">
              Kelola Gerakan Workout
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Hak Admin Khusus: Tambah gerakan latihan workout baru dengan video MP4, durasi terukur, target otot, dan tautkan ke kategori mana pun (termasuk kategori baru!).
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Gerakan Workout</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white dark:bg-navy-900 p-4 rounded-3xl border border-slate-200/70 dark:border-navy-800 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari gerakan atau target otot..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
          />
        </div>

        {/* Categories Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setActiveCategoryFilter('semua')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategoryFilter === 'semua'
                ? 'bg-slate-900 text-white dark:bg-lime-500 dark:text-slate-950 shadow-sm'
                : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            Semua ({workouts.length})
          </button>
          {categories.map((c) => {
            const count = workouts.filter(w => w.category === c.slug).length;
            return (
              <button
                key={c.slug}
                onClick={() => setActiveCategoryFilter(c.slug)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategoryFilter === c.slug
                    ? 'bg-slate-900 text-white dark:bg-lime-500 dark:text-slate-950 shadow-sm'
                    : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {c.name} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Workouts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredWorkouts.map((w) => (
          <div
            key={w.id}
            className="bg-white dark:bg-navy-900 rounded-[28px] p-5 border border-slate-200/70 dark:border-navy-800 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
          >
            {/* Top info */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lime-100 text-lime-800 dark:bg-lime-950/60 dark:text-lime-300">
                  {w.categoryLabel || w.category}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => openEditModal(w)}
                    title="Ubah Gerakan"
                    className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(w.id)}
                    title="Hapus Gerakan"
                    className="p-1.5 rounded-xl text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Video Preview Thumbnail */}
              <div 
                onClick={() => setPreviewVideoUrl(w.video)}
                className="relative rounded-2xl overflow-hidden aspect-video bg-slate-950/80 mb-3 cursor-pointer group/video shadow-inner flex items-center justify-center"
              >
                <video
                  src={w.video}
                  muted
                  preload="metadata"
                  className="w-full h-full object-cover opacity-70 group-hover/video:opacity-90 transition-opacity"
                />
                <div className="absolute inset-0 bg-slate-950/30 flex items-center justify-center">
                  <span className="p-3 rounded-full bg-lime-500 text-slate-950 shadow-lg group-hover/video:scale-110 transition-transform">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                </div>
                <span className="absolute bottom-2 right-2 bg-slate-950/80 text-white font-mono text-[10px] px-2 py-0.5 rounded-md backdrop-blur-sm">
                  {w.formattedDuration || `00:${w.duration}`}
                </span>
              </div>

              {/* Title & Target */}
              <h3 className="font-gliker text-base font-bold text-slate-900 dark:text-white group-hover:text-lime-600 dark:group-hover:text-lime-400 transition-colors">
                {w.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-500" />
                <span>Otot: {w.targetMuscle || 'Kardio Total'}</span>
              </p>
            </div>

            {/* Bottom details */}
            <div className="pt-3 mt-3 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between text-[11px] text-slate-400">
              <span className="capitalize">Usia: {w.ageGroup || 'Dewasa'}</span>
              <button
                onClick={() => setPreviewVideoUrl(w.video)}
                className="text-xs font-semibold text-lime-600 dark:text-lime-400 hover:underline flex items-center gap-1"
              >
                <span>Putar Video</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal Preview */}
      {previewVideoUrl && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 rounded-[32px] max-w-2xl w-full p-4 shadow-2xl border border-white/10 relative">
            <button
              onClick={() => setPreviewVideoUrl(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/90"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="rounded-2xl overflow-hidden aspect-video bg-black">
              <video
                src={previewVideoUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-red-200 dark:border-red-900/50 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Hapus Gerakan Workout Ini?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Gerakan ini tidak akan muncul lagi di daftar latihan pengguna.</p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Workout Movement Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 rounded-[32px] max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 dark:border-navy-800 max-h-[90vh] overflow-y-auto no-scrollbar space-y-5">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <div className="flex items-center gap-2.5">
                <span className="p-2.5 rounded-2xl bg-lime-100 dark:bg-lime-950/70 text-lime-600 dark:text-lime-400">
                  <Dumbbell className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                    {editingWorkout ? 'Ubah Gerakan Workout' : 'Tambah Gerakan Workout Baru'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sertakan durasi, target otot, dan video demonstrasi gerakan.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="space-y-4">
              {feedback.text && (
                <div className={`p-3 rounded-2xl text-xs flex items-center gap-2 ${
                  feedback.type === 'error'
                    ? 'bg-red-50 text-red-600 border border-red-200 dark:bg-red-950/50'
                    : 'bg-lime-50 text-lime-700 border border-lime-200 dark:bg-lime-950/50'
                }`}>
                  {feedback.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
                  <span>{feedback.text}</span>
                </div>
              )}

              {/* 1. Nama Gerakan */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Nama Gerakan Latihan <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Plank Hold, Glute Bridge, Jumping Jacks"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white font-medium"
                />
              </div>

              {/* 2. Kategori Workout */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Kategori / Jenis Workout
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name} {c.isDefault ? '(Bawaan)' : '(Kustom)'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Durasi Gerakan (Detik)
                  </label>
                  <input
                    type="number"
                    min="15"
                    max="600"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* 3. Target Otot & Golongan Usia */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Target Otot Terlatih
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Perut (Core), Paha, Kardio Paru"
                    value={targetMuscle}
                    onChange={(e) => setTargetMuscle(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Target Golongan Usia
                  </label>
                  <select
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                  >
                    <option value="dewasa">Dewasa (&lt; 60 Tahun)</option>
                    <option value="lansia">Khusus Lansia (≥ 60 Tahun)</option>
                    <option value="semua">Semua Golongan Usia</option>
                  </select>
                </div>
              </div>

              {/* 4. Pilih Video MP4 */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Pilih Video Gerakan Demonstrasi
                </label>
                <select
                  value={video}
                  onChange={(e) => { setVideo(e.target.value); setCustomVideoUrl(''); }}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                >
                  {PRESET_VIDEOS.map((v) => (
                    <option key={v.path} value={v.path}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Atau URL Video Kustom */}
              <div>
                <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
                  Atau masukkan URL / path video MP4 kustom:
                </label>
                <input
                  type="text"
                  placeholder="/assets/Workout/... atau https://..."
                  value={customVideoUrl}
                  onChange={(e) => setCustomVideoUrl(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs font-mono text-slate-700 dark:text-slate-300 focus:outline-none"
                />
              </div>

              {/* Video mini preview */}
              <div className="p-3 rounded-2xl bg-slate-100 dark:bg-navy-950/70 border border-slate-200 dark:border-navy-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 truncate">
                  <Video className="w-4 h-4 text-lime-600 shrink-0" />
                  <span className="truncate">{customVideoUrl || video}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewVideoUrl(customVideoUrl || video)}
                  className="px-3 py-1 rounded-xl bg-slate-900 text-white dark:bg-lime-500 dark:text-slate-950 text-[11px] font-bold shrink-0"
                >
                  Tes Video
                </button>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-lime-500 hover:bg-lime-400 text-slate-950 shadow-md transition-transform active:scale-95"
                >
                  {editingWorkout ? 'Simpan Perubahan' : 'Tambah Gerakan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminWorkoutsTab;
