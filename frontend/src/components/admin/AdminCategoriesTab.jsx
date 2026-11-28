import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Layers, 
  Check, 
  AlertCircle, 
  Sparkles, 
  Lock, 
  ShieldAlert,
  X,
  ExternalLink
} from 'lucide-react';
import { 
  fetchWorkoutCategories, 
  createWorkoutCategory, 
  updateWorkoutCategory, 
  deleteWorkoutCategory 
} from '../../services/api';

const PRESET_ICONS = [
  { label: 'Dalam Rumah (Latihan)', path: '/assets/Workout/DalamRumah.jpg' },
  { label: 'Luar Rumah (Jogging)', path: '/assets/Workout/LuarRumah.jpg' },
  { label: 'Khusus Lansia (Sendi)', path: '/assets/Workout/lansia.jpg' },
  { label: 'Work 1 (Beban/Dumbbell)', path: '/assets/dashboard/work1.png' },
  { label: 'Work 2 (Kardio/Pelari)', path: '/assets/dashboard/work2.png' },
  { label: 'Work 3 (Lansia/Sendi)', path: '/assets/dashboard/work3.png' },
  { label: 'Shape 1 (Aksen Hijau)', path: '/assets/Workout/shape1.png' },
  { label: 'Shape 2 (Aksen Biru)', path: '/assets/Workout/shape2.png' },
  { label: 'Shape 3 (Aksen Oranye)', path: '/assets/Workout/shape3.png' },
];

const AdminCategoriesTab = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  
  // Form State
  const [name, setName] = useState('');
  const [cardTitle, setCardTitle] = useState('');
  const [description, setDescription] = useState('');
  const [slug, setSlug] = useState('');
  const [imageUrl, setImageUrl] = useState('/assets/dashboard/work1.png');
  const [customImageUrl, setCustomImageUrl] = useState('');
  
  // Feedback
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const loadCategories = async () => {
    setIsLoading(true);
    try {
      const data = await fetchWorkoutCategories();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const openAddModal = () => {
    setEditingCategory(null);
    setName('');
    setCardTitle('');
    setDescription('');
    setSlug('');
    setImageUrl('/assets/dashboard/work1.png');
    setCustomImageUrl('');
    setFeedback({ type: '', text: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setName(cat.name);
    setCardTitle(cat.cardTitle);
    setDescription(cat.description || '');
    setSlug(cat.slug);
    setImageUrl(cat.image || '/assets/dashboard/work1.png');
    setCustomImageUrl('');
    setFeedback({ type: '', text: '' });
    setIsModalOpen(true);
  };

  const handleNameChange = (val) => {
    setName(val);
    if (!editingCategory) {
      // Auto-generate card title and slug
      const upper = val.trim().toUpperCase();
      setCardTitle(upper ? `WORKOUT ${upper}` : '');
      const autoSlug = val.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
      setSlug(autoSlug);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setFeedback({ type: 'error', text: 'Nama jenis workout wajib diisi' });
      return;
    }

    const finalImage = customImageUrl.trim() ? customImageUrl.trim() : imageUrl;

    try {
      if (editingCategory) {
        await updateWorkoutCategory(editingCategory.id, {
          name: name.trim(),
          cardTitle: cardTitle.trim() || `WORKOUT ${name.trim().toUpperCase()}`,
          description: description.trim(),
          image: finalImage,
        });
        setFeedback({ type: 'success', text: 'Jenis workout berhasil diperbarui!' });
      } else {
        await createWorkoutCategory({
          slug: slug.trim() || name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_'),
          name: name.trim(),
          cardTitle: cardTitle.trim() || `WORKOUT ${name.trim().toUpperCase()}`,
          description: description.trim(),
          image: finalImage,
        });
        setFeedback({ type: 'success', text: 'Jenis workout baru berhasil ditambahkan!' });
      }

      await loadCategories();
      setTimeout(() => {
        setIsModalOpen(false);
        setFeedback({ type: '', text: '' });
      }, 900);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan kategori workout' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteWorkoutCategory(id);
      setDeleteConfirmId(null);
      await loadCategories();
    } catch (err) {
      alert(err.message || 'Gagal menghapus kategori');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-navy-900 p-6 rounded-[28px] border border-slate-200/70 dark:border-navy-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-lime-100 dark:bg-lime-950/60 text-lime-600 dark:text-lime-400">
              <Layers className="w-5 h-5" />
            </span>
            <h2 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white">
              Jenis & Kategori Workout
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Hak Admin Khusus: Tambah jenis workout lain selain 3 bawaan sistem (<span className="font-semibold text-slate-700 dark:text-slate-200">Didalam Rumah</span>, <span className="font-semibold text-slate-700 dark:text-slate-200">Diluar Rumah</span>, dan <span className="font-semibold text-slate-700 dark:text-slate-200">Khusus Lansia</span>). Kategori baru akan langsung muncul di halaman Workout & Dashboard!
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Jenis Workout Baru</span>
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => (
          <div
            key={cat.id || cat.slug}
            className="bg-white dark:bg-navy-900 rounded-[28px] p-5 border border-slate-200/70 dark:border-navy-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group"
          >
            {/* Top Status Badge */}
            <div className="flex items-center justify-between gap-2 mb-3">
              {cat.isDefault ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-full">
                  <Lock className="w-3 h-3 text-slate-400" />
                  Bawaan Sistem
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-lime-100 text-lime-800 dark:bg-lime-950/70 dark:text-lime-300 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3 text-amber-500" />
                  Kategori Kustom Admin
                </span>
              )}

              {/* Actions */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => openEditModal(cat)}
                  title="Ubah Kategori"
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-navy-800 transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                </button>

                {!cat.isDefault && (
                  <button
                    onClick={() => setDeleteConfirmId(cat.id)}
                    title="Hapus Kategori"
                    className="p-2 rounded-xl text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Main Category Preview Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-lime-50 to-emerald-50/50 dark:from-navy-800 dark:to-navy-800/60 border border-lime-200/50 dark:border-navy-700 flex items-center justify-between gap-4 mb-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-gliker font-bold text-lg text-slate-900 dark:text-white truncate">
                  {cat.cardTitle || cat.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5">
                  {cat.description || 'Latihan kebugaran adaptif'}
                </p>
                <div className="mt-2 inline-block px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-navy-900 text-[10px] font-mono text-slate-600 dark:text-slate-400">
                  slug: {cat.slug}
                </div>
              </div>

              <img
                src={cat.image || '/assets/dashboard/work1.png'}
                alt={cat.name}
                className="w-14 h-14 object-contain drop-shadow shrink-0"
              />
            </div>

            {/* Bottom info */}
            <div className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100 dark:border-navy-800">
              <span>Nama: <strong className="text-slate-700 dark:text-slate-300">{cat.name}</strong></span>
              <span>Aktif di Rute /workout</span>
            </div>
          </div>
        ))}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-red-200 dark:border-red-900/50 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <span className="p-3 rounded-2xl bg-red-100 dark:bg-red-950/60">
                <ShieldAlert className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Hapus Kategori Workout?</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Tindakan ini permanen dan menghapus kategori ini dari pilihan workout.</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow-sm"
              >
                Ya, Hapus Kategori
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 rounded-[32px] max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200 dark:border-navy-800 max-h-[90vh] overflow-y-auto no-scrollbar space-y-5">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <div className="flex items-center gap-2.5">
                <span className="p-2.5 rounded-2xl bg-lime-100 dark:bg-lime-950/70 text-lime-600 dark:text-lime-400">
                  <Plus className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                    {editingCategory ? 'Ubah Jenis Workout' : 'Tambah Jenis Workout Baru'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Kategori baru di luar Didalam Rumah, Diluar Rumah, dan Khusus Lansia.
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
                    ? 'bg-red-50 text-red-600 border border-red-200 dark:bg-red-950/50 dark:border-red-900'
                    : 'bg-lime-50 text-lime-700 border border-lime-200 dark:bg-lime-950/50 dark:border-lime-900'
                }`}>
                  {feedback.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
                  <span>{feedback.text}</span>
                </div>
              )}

              {/* 1. Nama Kategori */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Nama Jenis Workout <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Yoga & Meditasi, Senam Kantor, Peregangan Sendi"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                />
              </div>

              {/* 2. Judul Kartu Tampilan */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Judul Tampilan Kartu (Gliker Header)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: WORKOUT Yoga & MEDITASI"
                  value={cardTitle}
                  onChange={(e) => setCardTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white font-medium"
                />
              </div>

              {/* 3. Slug Identifier */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Slug / Kunci Kategori (Otomatis)
                </label>
                <input
                  type="text"
                  disabled={!!editingCategory}
                  placeholder="yoga_meditasi"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_]+/g, ''))}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-950/70 border border-slate-200 dark:border-navy-700 text-xs font-mono text-slate-600 dark:text-slate-400 focus:outline-none"
                />
              </div>

              {/* 4. Deskripsi Singkat */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Deskripsi Singkat Gerakan
                </label>
                <textarea
                  rows="2"
                  placeholder="Contoh: Fleksibilitas sendi, relaksasi pernapasan, dan pereda stres harian."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                />
              </div>

              {/* 5. Pilih Icon / Gambar Preset */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Pilih Ikon / Ilustrasi Kartu
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {PRESET_ICONS.map((icon) => (
                    <button
                      type="button"
                      key={icon.path}
                      onClick={() => { setImageUrl(icon.path); setCustomImageUrl(''); }}
                      className={`p-2.5 rounded-2xl border text-center flex flex-col items-center gap-1.5 transition-all ${
                        imageUrl === icon.path && !customImageUrl
                          ? 'border-lime-500 bg-lime-50 dark:bg-lime-950/40 ring-2 ring-lime-500/40'
                          : 'border-slate-200 dark:border-navy-700 hover:bg-slate-50 dark:hover:bg-navy-800'
                      }`}
                    >
                      <img src={icon.path} alt={icon.label} className="w-10 h-10 object-contain drop-shadow" />
                      <span className="text-[10px] text-slate-600 dark:text-slate-400 truncate w-full">{icon.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Preview Card */}
              <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-navy-950/80 border border-slate-200 dark:border-navy-800">
                <p className="text-[10px] font-bold uppercase text-slate-500 mb-2 tracking-wider">Preview Kartu di Dashboard & Workout:</p>
                <div className="bg-lime-400 text-slate-950 rounded-2xl p-4 flex items-center justify-between shadow-md">
                  <div>
                    <span className="inline-block text-[9px] font-bold uppercase bg-slate-950 text-white px-2 py-0.5 rounded-full mb-1">
                      Kategori Baru
                    </span>
                    <h4 className="font-gliker text-base font-black">{cardTitle || 'WORKOUT YOGA'}</h4>
                    <p className="text-[10px] opacity-80 mt-0.5">{description || 'Latihan kebugaran adaptif'}</p>
                  </div>
                  <img src={imageUrl} alt="preview" className="w-12 h-12 object-contain" />
                </div>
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
                  {editingCategory ? 'Simpan Perubahan' : 'Tambah Kategori'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategoriesTab;
