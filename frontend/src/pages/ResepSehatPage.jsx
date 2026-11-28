import React, { useState, useEffect } from 'react';
import { Utensils, Flame, Sparkles, Filter } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchRecipes, RECIPES_DATA } from '../services/api';
import RecipeDetailModal from '../components/common/RecipeDetailModal';

const ResepSehatPage = () => {
  const { currentUser } = useAuth();
  const [recipes, setRecipes] = useState(RECIPES_DATA);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [activeFilter, setActiveFilter] = useState('semua'); // 'semua' | 'rekomendasi' | 'dewasa' | 'lansia'

  useEffect(() => {
    fetchRecipes().then((data) => {
      if (data && data.length > 0) {
        setRecipes(data);
      }
    });
  }, []);

  // Filter logic
  const filteredRecipes = recipes.filter((recipe) => {
    if (activeFilter === 'semua') return true;
    if (activeFilter === 'rekomendasi') {
      const matchAge = currentUser?.ageGroup === recipe.ageGroup;
      const matchAct = currentUser?.activityGroup === recipe.activityGroup;
      return matchAge && matchAct;
    }
    if (activeFilter === 'dewasa') return recipe.ageGroup === 'dewasa';
    if (activeFilter === 'lansia') return recipe.ageGroup === 'lansia';
    return true;
  });

  return (
    <div className="space-y-8 select-none">
      
      {/* 1. Top Banner Resep Sehat */}
      <div className="w-full rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-lg border border-slate-200/60 dark:border-white/10">
        <img 
          src="/assets/ResepSehat/BannerMakan.png" 
          alt="Banner Resep Sehat" 
          className="w-full h-auto object-cover block" 
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-gliker text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Pilihan Resep Bergizi
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Menyesuaikan kebutuhan nutrisi dan kalori seimbang harianmu.
          </p>
        </div>

        <div className="flex items-center gap-2 p-1.5 rounded-full bg-white dark:bg-navy-900 shadow-sm border border-slate-200/70 dark:border-navy-800">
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

      {/* 2. Grid of Recipe Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredRecipes.map((recipe) => (
          <div
            key={recipe.id}
            className="bg-white dark:bg-navy-900 rounded-[32px] p-6 shadow-sm border border-slate-200/70 dark:border-navy-800 flex flex-col items-center text-center justify-between hover:shadow-xl hover:scale-105 transition-all duration-300 group"
          >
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
              <span className="text-[#a0522d] dark:text-[#cd853f]">{recipe.lastName || recipe.name.split(' ').slice(1).join(' ')}</span>
            </h3>

            {/* Calories badge */}
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-3">
              {recipe.calories} kkal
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
              Resep
            </button>
          </div>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

    </div>
  );
};

export default ResepSehatPage;
