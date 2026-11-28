import React from 'react';
import { ArrowLeft, Flame, Heart, DollarSign, Tag, Check } from 'lucide-react';
import { useHealthData } from '../../context/HealthDataContext';

const RecipeDetailModal = ({ recipe, onClose }) => {
  const { isFavoriteRecipe, toggleFavoriteRecipe } = useHealthData();

  if (!recipe) return null;

  const isFav = isFavoriteRecipe(recipe.id);

  const getCostBadgeClass = (category) => {
    switch (category) {
      case 'hemat':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700';
      case 'premium':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-950/50 dark:text-purple-300 border border-purple-300 dark:border-purple-700';
      case 'sedang':
      default:
        return 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-300 dark:border-amber-700';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white dark:bg-navy-900 rounded-[32px] max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-navy-800 relative max-h-[90vh] overflow-y-auto no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar with Back button & Favorite button */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-600 dark:text-slate-300 transition-colors"
            title="Tutup dan kembali"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-xs font-semibold">Kembali ke Daftar Resep</span>
          </button>

          <button
            onClick={() => toggleFavoriteRecipe(recipe.id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
              isFav
                ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
                : 'bg-slate-100 hover:bg-slate-200 dark:bg-navy-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{isFav ? 'Resep Favorit' : 'Simpan Resep'}</span>
          </button>
        </div>

        {/* Top Header with circular image & title */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-6">
          <div className="relative w-36 h-36 rounded-full overflow-hidden shadow-lg border-4 border-lime-400 shrink-0">
            <img 
              src={recipe.image} 
              alt={recipe.name} 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="text-center sm:text-left space-y-2">
            <h3 className="font-gliker text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              <span>{recipe.firstName} </span>
              <span className="text-[#a0522d] dark:text-[#cd853f]">{recipe.lastName}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {recipe.description}
            </p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              {/* Calories */}
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300">
                <Flame className="w-3.5 h-3.5" />
                {recipe.calories} kkal / porsi
              </span>
              
              {/* Cost Category & Range */}
              {recipe.costPerServing && (
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${getCostBadgeClass(recipe.costCategory)}`}>
                  <Tag className="w-3.5 h-3.5" />
                  {recipe.costPerServing} • {recipe.costTier || 'Sedang'}
                </span>
              )}

              {/* Age group badge */}
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-lime-100 dark:bg-lime-950/40 text-lime-700 dark:text-lime-300 uppercase tracking-wider">
                {recipe.ageGroup}
              </span>
            </div>
          </div>
        </div>

        {/* Green rounded box for Bahan-bahan */}
        <div className="bg-[#bbf7d0]/50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl p-5 mb-5">
          <h4 className="font-bold text-sm text-slate-900 dark:text-emerald-300 uppercase tracking-wider mb-3">
            Bahan-bahan:
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-800 dark:text-slate-200 list-disc list-inside">
            {recipe.ingredients.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Green rounded box for Cara Pembuatan */}
        <div className="bg-[#bbf7d0]/50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 rounded-2xl p-5 mb-6">
          <h4 className="font-bold text-sm text-slate-900 dark:text-emerald-300 uppercase tracking-wider mb-3">
            Cara Pembuatan:
          </h4>
          <ol className="space-y-2 text-xs text-slate-800 dark:text-slate-200 list-decimal list-inside">
            {recipe.instructions.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </div>

        {/* Action Button */}
        <button
          onClick={onClose}
          className="w-full py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-[#a0522d] to-[#8b4513] text-white shadow-md hover:opacity-95 transition-all text-center"
        >
          Selesai Membaca Resep
        </button>
      </div>
    </div>
  );
};

export default RecipeDetailModal;
