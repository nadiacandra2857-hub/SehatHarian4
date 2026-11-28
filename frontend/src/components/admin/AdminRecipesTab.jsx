import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  UtensilsCrossed, 
  Search, 
  Flame, 
  Check, 
  AlertCircle, 
  Eye, 
  X, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { 
  fetchRecipes, 
  createRecipe, 
  updateRecipe, 
  deleteRecipe 
} from '../../services/api';
import RecipeDetailModal from '../common/RecipeDetailModal';

const PRESET_DISHES = [
  { label: 'Buddha Bowl', path: '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png' },
  { label: 'Salad Prosciutto', path: '/assets/ResepSehat/DatasetMakanan/Salad_Prosciutto.png' },
  { label: 'Greek Salad', path: '/assets/ResepSehat/DatasetMakanan/Greek_Salad.png' },
  { label: 'Chicken Bowl', path: '/assets/ResepSehat/DatasetMakanan/Chicken_Bowl.png' },
  { label: 'Avocado Toast', path: '/assets/ResepSehat/DatasetMakanan/Avocado_Toast.png' },
  { label: 'Breakfast Hash', path: '/assets/ResepSehat/DatasetMakanan/Breakfast_Hash.png' },
  { label: 'Chicken Stir-Fry', path: '/assets/ResepSehat/DatasetMakanan/Chicken_Stir-Fry.png' },
  { label: 'French Toast', path: '/assets/ResepSehat/DatasetMakanan/French_Toast.png' },
];

const AdminRecipesTab = () => {
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [ageFilter, setAgeFilter] = useState('semua');
  
  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [previewRecipe, setPreviewRecipe] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Form State
  const [name, setName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [calories, setCalories] = useState(400);
  const [ageGroup, setAgeGroup] = useState('dewasa');
  const [activityGroup, setActivityGroup] = useState('luar_rumah');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [ingredientsText, setIngredientsText] = useState('');
  const [instructionsText, setInstructionsText] = useState('');

  // Feedback
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const loadRecipes = async () => {
    setIsLoading(true);
    try {
      const data = await fetchRecipes();
      setRecipes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  const openAddModal = () => {
    setEditingRecipe(null);
    setName('');
    setFirstName('');
    setLastName('');
    setCalories(380);
    setAgeGroup('dewasa');
    setActivityGroup('luar_rumah');
    setDescription('');
    setImage('/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png');
    setCustomImageUrl('');
    setIngredientsText('1 porsi nasi hangat\n100g sayuran hijau segar\n1 butir telur rebus\n1 sdm minyak zaitun extra virgin\nGaram dan lada secukupnya');
    setInstructionsText('Cuci bersih seluruh sayuran dan tiriskan hingga kering.\nRebus telur selama 8 menit hingga matang sempurna, lalu belah dua.\nTata nasi hangat dan sayuran di dalam mangkuk saji.\nSiram dengan minyak zaitun dan taburi sedikit garam serta lada.');
    setFeedback({ type: '', text: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (r) => {
    setEditingRecipe(r);
    setName(r.name);
    setFirstName(r.firstName || r.name.split(' ')[0] || '');
    setLastName(r.lastName || r.name.split(' ').slice(1).join(' ') || '');
    setCalories(r.calories || 350);
    setAgeGroup(r.ageGroup || 'dewasa');
    setActivityGroup(r.activityGroup || 'luar_rumah');
    setDescription(r.description || '');
    setImage(r.image || '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png');
    setCustomImageUrl('');
    setIngredientsText(Array.isArray(r.ingredients) ? r.ingredients.join('\n') : '');
    setInstructionsText(Array.isArray(r.instructions) ? r.instructions.join('\n') : '');
    setFeedback({ type: '', text: '' });
    setIsModalOpen(true);
  };

  const handleNameChange = (val) => {
    setName(val);
    const parts = val.trim().split(/\s+/);
    if (parts.length > 0) {
      setFirstName(parts[0]);
      setLastName(parts.length > 1 ? parts.slice(1).join(' ') : '');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setFeedback({ type: 'error', text: 'Nama menu makanan wajib diisi' });
      return;
    }

    const ingredientsList = ingredientsText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    const instructionsList = instructionsText
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    if (ingredientsList.length === 0) {
      setFeedback({ type: 'error', text: 'Bahan-bahan makanan wajib diisi minimal 1 item' });
      return;
    }
    if (instructionsList.length === 0) {
      setFeedback({ type: 'error', text: 'Cara pembuatan makanan wajib diisi minimal 1 langkah' });
      return;
    }

    const finalImage = customImageUrl.trim() ? customImageUrl.trim() : image;

    try {
      const payload = {
        name: name.trim(),
        firstName: firstName.trim() || name.trim().split(' ')[0],
        lastName: lastName.trim() || (name.trim().split(' ').slice(1).join(' ') || ''),
        calories: Number(calories) || 350,
        ageGroup,
        activityGroup,
        description: description.trim(),
        image: finalImage,
        ingredients: ingredientsList,
        instructions: instructionsList,
      };

      if (editingRecipe) {
        await updateRecipe(editingRecipe.id, payload);
        setFeedback({ type: 'success', text: 'Resep menu makanan berhasil diperbarui!' });
      } else {
        await createRecipe(payload);
        setFeedback({ type: 'success', text: 'Resep menu makanan baru berhasil ditambahkan!' });
      }

      await loadRecipes();
      setTimeout(() => {
        setIsModalOpen(false);
        setFeedback({ type: '', text: '' });
      }, 900);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan resep' });
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteRecipe(id);
      setDeleteConfirmId(null);
      await loadRecipes();
    } catch (err) {
      alert(err.message || 'Gagal menghapus resep');
    }
  };

  // Filtered
  const filteredRecipes = recipes.filter(r => {
    const matchAge = ageFilter === 'semua' || r.ageGroup === ageFilter;
    const matchSearch = !searchQuery.trim() || 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.description && r.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchAge && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-navy-900 p-6 rounded-[28px] border border-slate-200/70 dark:border-navy-800 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 rounded-xl bg-lime-100 dark:bg-lime-950/60 text-lime-600 dark:text-lime-400">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <h2 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white">
              Kelola Menu Makanan & Resep
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Hak Admin Khusus: Menambah menu baru lengkap dengan bahan & cara pembuatan, mengubah rincian resep, serta menghapus menu makanan yang tidak lagi tersedia.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Menu & Resep Baru</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white dark:bg-navy-900 p-4 rounded-3xl border border-slate-200/70 dark:border-navy-800 shadow-sm">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari menu makanan atau bahan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-lime-500"
          />
        </div>

        {/* Filter by Age Group */}
        <div className="flex items-center gap-2">
          {['semua', 'dewasa', 'lansia'].map((f) => (
            <button
              key={f}
              onClick={() => setAgeFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all ${
                ageFilter === f
                  ? 'bg-slate-900 text-white dark:bg-lime-500 dark:text-slate-950 shadow-sm'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              {f === 'semua' ? `Semua Menu (${recipes.length})` : f}
            </button>
          ))}
        </div>
      </div>

      {/* Recipes Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredRecipes.map((r) => (
          <div
            key={r.id}
            className="bg-white dark:bg-navy-900 rounded-[32px] p-5 border border-slate-200/70 dark:border-navy-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Top Action Icons */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-lime-100 text-lime-800 dark:bg-lime-950/60 dark:text-lime-300">
                  {r.calories} kkal
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPreviewRecipe(r)}
                    title="Lihat Rincian Resep"
                    className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => openEditModal(r)}
                    title="Ubah Resep"
                    className="p-1.5 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(r.id)}
                    title="Hapus Menu"
                    className="p-1.5 rounded-xl text-red-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Circular Dish Image */}
              <div className="w-36 h-36 mx-auto rounded-full overflow-hidden shadow-md border-2 border-lime-200 dark:border-navy-700 mb-4 bg-slate-50 flex items-center justify-center group-hover:scale-105 transition-transform">
                <img
                  src={r.image || '/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png'}
                  alt={r.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Dish Name */}
              <h3 className="font-gliker text-lg font-bold text-center text-slate-900 dark:text-white leading-snug">
                <span>{r.firstName || r.name.split(' ')[0]} </span>
                <span className="text-amber-800 dark:text-amber-400">{r.lastName || r.name.split(' ').slice(1).join(' ')}</span>
              </h3>

              <p className="text-xs text-slate-500 dark:text-slate-400 text-center line-clamp-2 mt-1 px-1">
                {r.description || 'Pilihan makanan bernutrisi tinggi.'}
              </p>
            </div>

            {/* Bottom Meta */}
            <div className="pt-3 mt-3 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between text-[11px] text-slate-400">
              <span className="capitalize">{r.ageGroup || 'Dewasa'} • {r.activityGroup === 'dalam_rumah' ? 'Dalam Rumah' : 'Luar Rumah'}</span>
              <button
                onClick={() => setPreviewRecipe(r)}
                className="font-bold text-amber-800 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>Resep &gt;&gt;</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Recipe Modal Preview */}
      {previewRecipe && (
        <RecipeDetailModal
          recipe={previewRecipe}
          onClose={() => setPreviewRecipe(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 rounded-[28px] max-w-md w-full p-6 shadow-2xl border border-red-200 dark:border-red-900/50 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Hapus Menu Makanan Ini?</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Menu makanan ini akan dihapus dari sistem dan tidak muncul lagi di halaman Resep Sehat maupun Dashboard.</p>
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
                Ya, Hapus Resep
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Recipe Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy-900 rounded-[32px] max-w-2xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 dark:border-navy-800 max-h-[90vh] overflow-y-auto no-scrollbar space-y-5">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <div className="flex items-center gap-2.5">
                <span className="p-2.5 rounded-2xl bg-lime-100 dark:bg-lime-950/70 text-lime-600 dark:text-lime-400">
                  <UtensilsCrossed className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                    {editingRecipe ? 'Ubah Menu Makanan & Resep' : 'Tambah Menu Makanan & Resep Baru'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Lengkapi nama, kalori, bahan-bahan, dan cara pembuatan berurutan.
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

              {/* 1. Nama Menu & Kalori */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Nama Menu Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Salmon Bowl, Salad Alpukat, Sup Sehat"
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Kalori (Kkal)
                  </label>
                  <input
                    type="number"
                    min="50"
                    max="2000"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-sm focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {/* 2. Target Usia & Kesibukan */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Target Golongan Usia
                  </label>
                  <select
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                  >
                    <option value="dewasa">Dewasa (&lt; 60 Tahun)</option>
                    <option value="lansia">Khusus Lansia (≥ 60 Tahun)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Target Kesibukan
                  </label>
                  <select
                    value={activityGroup}
                    onChange={(e) => setActivityGroup(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                  >
                    <option value="luar_rumah">Di Luar Rumah (Pekerja Lapangan/Kantor)</option>
                    <option value="dalam_rumah">Di Dalam Rumah (WFH/Ibu Rumah Tangga)</option>
                  </select>
                </div>
              </div>

              {/* 3. Deskripsi Singkat */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Deskripsi Menu Makanan
                </label>
                <textarea
                  rows="2"
                  placeholder="Kombinasi kaya serat, vitamin, dan protein seimbang..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                />
              </div>

              {/* 4. Pilihan Foto Masakan */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Pilih Foto Masakan
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mb-2">
                  {PRESET_DISHES.map((dish) => (
                    <button
                      type="button"
                      key={dish.path}
                      onClick={() => { setImage(dish.path); setCustomImageUrl(''); }}
                      className={`p-1 rounded-2xl border aspect-square flex items-center justify-center transition-all ${
                        image === dish.path && !customImageUrl
                          ? 'border-lime-500 ring-2 ring-lime-500 bg-lime-50 dark:bg-lime-950/40'
                          : 'border-slate-200 dark:border-navy-700 hover:bg-slate-50'
                      }`}
                      title={dish.label}
                    >
                      <img src={dish.path} alt={dish.label} className="w-full h-full object-cover rounded-xl" />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder="Atau URL foto masakan kustom (/assets/... atau https://...)"
                  value={customImageUrl}
                  onChange={(e) => setCustomImageUrl(e.target.value)}
                  className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
                />
              </div>

              {/* 5. Bahan-Bahan (Kotak Hijau di Pop-up) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Bahan-bahan (1 Baris = 1 Item Bahan) <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[10px] text-lime-600 dark:text-lime-400 font-semibold">Tampil di Kotak Hijau Resep</span>
                </div>
                <textarea
                  rows="4"
                  required
                  placeholder={"1 porsi nasi hangat (±150g)\n1 butir telur rebus\n1/2 buah alpukat matang\n1 sdm minyak zaitun extra virgin"}
                  value={ingredientsText}
                  onChange={(e) => setIngredientsText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                />
              </div>

              {/* 6. Cara Pembuatan (Langkah-langkah Berurutan) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Cara Pembuatan (1 Baris = 1 Langkah Nomor) <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[10px] text-lime-600 dark:text-lime-400 font-semibold">Otomatis Bernomor</span>
                </div>
                <textarea
                  rows="4"
                  required
                  placeholder={"Rebus telur selama 8-9 menit sampai matang lembut.\nCuci bersih sayuran dan tiriskan sampai kering.\nTata nasi dan bahan lainnya secara melingkar di piring saji.\nSiram dressing minyak zaitun sebelum dinikmati."}
                  value={instructionsText}
                  onChange={(e) => setInstructionsText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-lime-500 text-slate-900 dark:text-white"
                />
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
                  {editingRecipe ? 'Simpan Perubahan' : 'Tambah Menu & Resep'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminRecipesTab;
