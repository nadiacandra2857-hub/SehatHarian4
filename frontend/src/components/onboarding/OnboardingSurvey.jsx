import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Clock, 
  Home, 
  Trees, 
  Droplet, 
  Scale, 
  Heart,
  TrendingUp,
  Info,
  Calendar,
  Zap,
  Coffee,
  CheckCircle2,
  Trophy,
  Target
} from 'lucide-react';
import confetti from 'canvas-confetti';

const OnboardingSurvey = ({ accountData, onComplete, onBackToAccount }) => {
  const [currentSlide, setCurrentSlide] = useState(1);
  const totalSlides = 10;

  // 1. Usia, 2. Jenis Kelamin, 3. Tinggi, 4. Berat, 5. Kalkulasi Real-Time,
  // 6. Tingkat Aktivitas, 7. Waktu Luang, 8. Indoor/Outdoor, 9. Target Tantangan, 10. Selesai & Rangkuman
  const [surveyData, setSurveyData] = useState({
    age: 26,
    gender: 'laki-laki', // 'laki-laki' | 'perempuan'
    height: 168, // cm (100–220 cm)
    weight: 62, // kg (35–140 kg)
    activityLevel: 'moderate', // 'sedentary' | 'light' | 'moderate' | 'very_active'
    freeTimePerDay: '15-30m', // '<15m' | '15-30m' | '30-60m' | '>60m'
    preferredLocation: 'indoor', // 'indoor' | 'outdoor'
    challengeDay: 90, // 30 | 60 | 90 | custom
    challengeChoice: '90', // '30' | '60' | '90' | 'custom'
    customChallengeDays: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Computed helper values
  const bmiValue = (surveyData.weight / Math.pow(surveyData.height / 100, 2)).toFixed(1);
  const getBmiStatus = (bmi) => {
    const val = parseFloat(bmi);
    if (val < 18.5) {
      return { 
        label: 'Berat Kurang', 
        color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 border-amber-300',
        advice: 'Tingkatkan asupan kalori bernutrisi dan porsi makanan padat gizi.',
        positionPercent: 18
      };
    }
    if (val < 25.0) {
      return { 
        label: 'Berat Normal / Ideal', 
        color: 'text-lime-700 dark:text-lime-300 bg-lime-50 dark:bg-lime-950/50 border-lime-300',
        advice: 'Pertahankan pola hidup aktif dan hidrasi harian yang seimbang.',
        positionPercent: 48
      };
    }
    if (val < 30.0) {
      return { 
        label: 'Kelebihan Berat', 
        color: 'text-orange-600 bg-orange-50 dark:bg-orange-950/40 border-orange-300',
        advice: 'Fokus pada olahraga rutin dan pengaturan porsi makan berserat.',
        positionPercent: 74
      };
    }
    return { 
      label: 'Obesitas', 
      color: 'text-red-600 bg-red-50 dark:bg-red-950/40 border-red-300',
      advice: 'Konsultasikan target latihan bertahap dan kurangi makanan olahan tinggi gula.',
      positionPercent: 92
    };
  };

  const bmiStatus = getBmiStatus(bmiValue);
  const recommendedWater = Math.round(surveyData.weight * 35);
  const glassCount = Math.round(recommendedWater / 200);
  const isLansia = surveyData.age >= 60;

  const handleNext = () => {
    if (currentSlide < totalSlides) {
      setCurrentSlide(prev => prev + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrev = () => {
    if (currentSlide > 1) {
      setCurrentSlide(prev => prev - 1);
    } else if (onBackToAccount) {
      onBackToAccount();
    }
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 }
      });

      if (onComplete) {
        await onComplete(surveyData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Activity level options
  const activityOptions = [
    {
      id: 'sedentary',
      title: 'Sedentari / Jarang Bergerak',
      badge: 'Minim Gerak',
      desc: 'Banyak duduk di meja kerja/WFH, minim jalan kaki (< 3.000 langkah/hari), jarang berolahraga.',
      icon: '🛋️'
    },
    {
      id: 'light',
      title: 'Aktivitas Ringan',
      badge: '1–2x Seminggu',
      desc: 'Sering berdiri, jalan santai keliling kompleks, atau peregangan ringan 1–2 kali per minggu.',
      icon: '🚶'
    },
    {
      id: 'moderate',
      title: 'Aktivitas Sedang',
      badge: '3–5x Seminggu (Ideal)',
      desc: 'Rutin berolahraga teratur 3–5 kali seminggu (workout, jogging, senam), stamina stabil & aktif.',
      icon: '🏃'
    },
    {
      id: 'very_active',
      title: 'Sangat Aktif',
      badge: 'Setiap Hari',
      desc: 'Latihan intensif 6–7 kali seminggu, sering angkat beban, atau pekerjaan fisik lapangan berat.',
      icon: '⚡'
    }
  ];

  // Free time options
  const freeTimeOptions = [
    {
      id: '<15m',
      title: '< 15 Menit',
      subtitle: 'Micro-Workout Cepat',
      desc: 'Sangat padat & sibuk. Pas untuk 1-2 gerakan cepat 45 detik di sela aktivitas harian.',
      badge: 'Kilat & Praktis'
    },
    {
      id: '15-30m',
      title: '15 – 30 Menit',
      subtitle: 'Sesi Sehat Konsisten',
      desc: 'Waktu emas harian. Cukup untuk sesi workout terarah dan konsistensi habit 90 hari.',
      badge: 'Paling Populer'
    },
    {
      id: '30-60m',
      title: '30 – 60 Menit',
      subtitle: 'Program Optimal',
      desc: 'Cukup untuk pemanasan, rangkaian video workout, pendinginan, dan catatan evaluasi.',
      badge: 'Optimal'
    },
    {
      id: '>60m',
      title: '> 60 Menit',
      subtitle: 'Leluasa & Komprehensif',
      desc: 'Sangat leluasa untuk eksplorasi semua menu resep, tracking tidur, dan tantangan hidrasi.',
      badge: 'Maksimal'
    }
  ];

  // Challenge options (30 hari / 60 hari / 90 hari / lainnya)
  const challengeOptions = [
    {
      id: '30',
      days: 30,
      title: '30 Hari',
      subtitle: 'Tantangan 1 Bulan',
      badge: 'Kilat & Pemula',
      desc: 'Membangun fondasi awal dan konsistensi kebiasaan sehat harian tanpa beban berlebih.',
      icon: '🌱'
    },
    {
      id: '60',
      days: 60,
      title: '60 Hari',
      subtitle: 'Tantangan 2 Bulan',
      badge: 'Konsistensi Menengah',
      desc: 'Memperkuat ritme tubuh, pembentukan stamina optimal, dan stabilitas metabolisme tubuh.',
      icon: '🔥'
    },
    {
      id: '90',
      days: 90,
      title: '90 Hari',
      subtitle: 'Tantangan 3 Bulan',
      badge: 'Rekomendasi Utama ⭐',
      desc: 'Transformasi gaya hidup sehat berkelanjutan sesuai acuan evaluasi standar WHO.',
      icon: '🏆'
    },
    {
      id: 'custom',
      days: null,
      title: 'Lainnya',
      subtitle: 'Tentukan Sendiri',
      badge: 'Kustom Bebas',
      desc: 'Tentukan jumlah hari target tantangan sesuai komitmen atau tujuan pribadimu.',
      icon: '🎯'
    }
  ];

  const slideTitles = [
    'Usia Pengguna',
    'Jenis Kelamin',
    'Tinggi Badan',
    'Berat Badan',
    'Kalkulasi Real-Time',
    'Tingkat Aktivitas',
    'Waktu Luang Harian',
    'Preferensi Lokasi',
    'Target Hari Tantangan',
    'Personalisasi Selesai'
  ];

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col justify-between min-h-[580px] select-none">
      
      {/* Stepper Header & Dynamic Progress Bar */}
      <div>
        <div className="flex items-center justify-between mb-2 text-xs">
          <button 
            type="button" 
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{currentSlide === 1 ? 'Kembali ke Akun' : 'Sebelumnya'}</span>
          </button>

          <div className="text-right">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              Slide {currentSlide} dari {totalSlides}
            </span>
            <span className="text-[11px] text-lime-600 dark:text-lime-400 font-semibold ml-2">
              ({slideTitles[currentSlide - 1]})
            </span>
          </div>
        </div>

        {/* Dynamic Progress Indicator */}
        <div className="w-full bg-slate-100 dark:bg-navy-800 h-2 rounded-full overflow-hidden mb-6">
          <div 
            className="h-full bg-gradient-to-r from-lime-500 via-emerald-400 to-lime-400 transition-all duration-500 rounded-full"
            style={{ width: `${(currentSlide / totalSlides) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Slide Content Area */}
      <div className="flex-1 flex flex-col justify-center py-2">
        
        {/* =========================================================
            SLIDE 1: USIA (Tombol stepper -/+, input angka, badge otomatis)
           ========================================================= */}
        {currentSlide === 1 && (
          <div className="space-y-6 animate-fadeIn text-center">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Pertanyaan 1 dari 8
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Berapa Usiamu Saat Ini?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Usia menentukan kategori latihan dan panduan menu sehat yang disesuaikan secara khusus untuk kebutuhan tubuhmu.
              </p>
            </div>

            {/* Stepper Display Card */}
            <div className="max-w-md mx-auto p-6 sm:p-8 rounded-[36px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 shadow-sm space-y-6">
              
              <div className="flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() => setSurveyData(p => ({ ...p, age: Math.max(10, p.age - 1) }))}
                  className="w-14 h-14 rounded-2xl bg-white dark:bg-navy-900 shadow-md border border-slate-200 dark:border-navy-700 font-black text-slate-800 dark:text-white hover:bg-lime-50 dark:hover:bg-navy-700 transition-all flex items-center justify-center text-2xl active:scale-95"
                >
                  -
                </button>

                <div className="flex items-baseline justify-center">
                  <input
                    type="number"
                    min="10"
                    max="100"
                    value={surveyData.age}
                    onChange={(e) => setSurveyData(p => ({ ...p, age: Math.max(10, Math.min(100, Number(e.target.value) || 10)) }))}
                    className="font-gliker text-6xl font-black text-slate-900 dark:text-white w-28 text-center bg-transparent border-b-2 border-lime-400 outline-none focus:border-lime-500"
                  />
                  <span className="text-sm font-bold text-slate-400 ml-1">tahun</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSurveyData(p => ({ ...p, age: Math.min(100, p.age + 1) }))}
                  className="w-14 h-14 rounded-2xl bg-white dark:bg-navy-900 shadow-md border border-slate-200 dark:border-navy-700 font-black text-slate-800 dark:text-white hover:bg-lime-50 dark:hover:bg-navy-700 transition-all flex items-center justify-center text-2xl active:scale-95"
                >
                  +
                </button>
              </div>

              {/* Deteksi Kategori Otomatis Badge */}
              <div className="pt-2">
                <div className={`p-4 rounded-2xl border transition-all flex items-center gap-3 text-left ${
                  isLansia 
                    ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200' 
                    : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                }`}>
                  <div className={`p-2 rounded-xl shrink-0 font-bold ${
                    isLansia ? 'bg-blue-500 text-white' : 'bg-emerald-500 text-white'
                  }`}>
                    {isLansia ? '👴' : '🏃'}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider">
                      {isLansia ? 'Deteksi: Golongan Lansia (≥ 60 tahun)' : 'Deteksi: Golongan Dewasa (< 60 tahun)'}
                    </h4>
                    <p className="text-[11px] opacity-80 mt-0.5">
                      {isLansia 
                        ? 'Gerakan workout akan difokuskan pada kelenturan sendi, kebugaran jantung, dan intensitas ramah lansia.'
                        : 'Gerakan workout akan difokuskan pada stamina, penguatan otot tubuh, dan pembakaran kalori aktif.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Preset Pills */}
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <span className="text-[11px] text-slate-400 mr-1">Pilihan Cepat:</span>
                {[18, 25, 35, 45, 60, 65].map((presetAge) => (
                  <button
                    key={presetAge}
                    type="button"
                    onClick={() => setSurveyData(p => ({ ...p, age: presetAge }))}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all border ${
                      surveyData.age === presetAge
                        ? 'bg-lime-500 border-lime-500 text-slate-950 shadow-sm'
                        : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:border-lime-400'
                    }`}
                  >
                    {presetAge} th
                  </button>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 2: JENIS KELAMIN (Kartu pilihan visual: Laki-laki / Perempuan)
           ========================================================= */}
        {currentSlide === 2 && (
          <div className="space-y-6 animate-fadeIn text-center">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Pertanyaan 2 dari 8
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Pilih Jenis Kelaminmu
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Jenis kelamin membantu sistem memperkirakan laju metabolisme basal (BMR) dan kebutuhan kalori harianmu.
              </p>
            </div>

            {/* 2 Big Visual Selection Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto pt-2">
              
              {/* Laki-laki */}
              <div
                onClick={() => setSurveyData(p => ({ ...p, gender: 'laki-laki' }))}
                className={`p-6 sm:p-8 rounded-[36px] border cursor-pointer transition-all relative flex flex-col items-center justify-between gap-4 text-center ${
                  surveyData.gender === 'laki-laki'
                    ? 'bg-lime-50 dark:bg-lime-950/30 border-lime-500 shadow-xl shadow-lime-500/15 ring-2 ring-lime-500'
                    : 'bg-white dark:bg-navy-800/80 border-slate-200/80 dark:border-navy-700 hover:border-lime-300'
                }`}
              >
                <div className="w-20 h-20 rounded-3xl bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 flex items-center justify-center text-4xl shadow-inner">
                  👨
                </div>

                <div>
                  <h3 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white">
                    Laki-laki
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Metabolisme aktif untuk target penguatan otot dan stamina kardio.
                  </p>
                </div>

                <div className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                  surveyData.gender === 'laki-laki'
                    ? 'bg-lime-500 border-lime-500 text-slate-950'
                    : 'border-slate-300 dark:border-navy-600 bg-transparent'
                }`}>
                  {surveyData.gender === 'laki-laki' && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
              </div>

              {/* Perempuan */}
              <div
                onClick={() => setSurveyData(p => ({ ...p, gender: 'perempuan' }))}
                className={`p-6 sm:p-8 rounded-[36px] border cursor-pointer transition-all relative flex flex-col items-center justify-between gap-4 text-center ${
                  surveyData.gender === 'perempuan'
                    ? 'bg-lime-50 dark:bg-lime-950/30 border-lime-500 shadow-xl shadow-lime-500/15 ring-2 ring-lime-500'
                    : 'bg-white dark:bg-navy-800/80 border-slate-200/80 dark:border-navy-700 hover:border-lime-300'
                }`}
              >
                <div className="w-20 h-20 rounded-3xl bg-pink-100 dark:bg-pink-950/60 text-pink-700 dark:text-pink-300 flex items-center justify-center text-4xl shadow-inner">
                  👩
                </div>

                <div>
                  <h3 className="font-gliker text-2xl font-bold text-slate-900 dark:text-white">
                    Perempuan
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Fokus keseimbangan kelenturan, pembentukan postur ideal, dan tonus tubuh.
                  </p>
                </div>

                <div className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                  surveyData.gender === 'perempuan'
                    ? 'bg-lime-500 border-lime-500 text-slate-950'
                    : 'border-slate-300 dark:border-navy-600 bg-transparent'
                }`}>
                  {surveyData.gender === 'perempuan' && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 3: TINGGI BADAN (Slider & display angka 100–220 cm)
           ========================================================= */}
        {currentSlide === 3 && (
          <div className="space-y-6 animate-fadeIn text-center">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Pertanyaan 3 dari 8
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Berapa Tinggi Badanmu?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Geser penggeser atau ketik langsung angka tinggi badanmu dalam satuan centimeter (cm).
              </p>
            </div>

            <div className="max-w-md mx-auto p-6 sm:p-8 rounded-[36px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 shadow-sm space-y-6">
              
              {/* Large Display & Stepper */}
              <div className="flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() => setSurveyData(p => ({ ...p, height: Math.max(100, p.height - 1) }))}
                  className="w-12 h-12 rounded-2xl bg-white dark:bg-navy-900 shadow-sm border border-slate-200 dark:border-navy-700 font-black text-slate-800 dark:text-white hover:bg-lime-50 transition-all flex items-center justify-center text-xl active:scale-95"
                >
                  -
                </button>

                <div className="flex items-baseline justify-center">
                  <span className="font-gliker text-6xl font-black text-slate-900 dark:text-white">
                    {surveyData.height}
                  </span>
                  <span className="text-base font-bold text-slate-400 ml-1.5">cm</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSurveyData(p => ({ ...p, height: Math.min(220, p.height + 1) }))}
                  className="w-12 h-12 rounded-2xl bg-white dark:bg-navy-900 shadow-sm border border-slate-200 dark:border-navy-700 font-black text-slate-800 dark:text-white hover:bg-lime-50 transition-all flex items-center justify-center text-xl active:scale-95"
                >
                  +
                </button>
              </div>

              {/* Slider 100 - 220 cm */}
              <div className="space-y-2">
                <input
                  type="range"
                  min="100"
                  max="220"
                  step="1"
                  value={surveyData.height}
                  onChange={(e) => setSurveyData(p => ({ ...p, height: Number(e.target.value) }))}
                  className="w-full accent-lime-500 cursor-pointer h-2.5 bg-slate-200 dark:bg-navy-700 rounded-lg"
                />
                <div className="flex justify-between text-[11px] font-semibold text-slate-400 px-1">
                  <span>100 cm</span>
                  <span className="text-lime-600 dark:text-lime-400 font-bold">Rata-rata: 165 cm</span>
                  <span>220 cm</span>
                </div>
              </div>

              {/* Quick Select Buttons */}
              <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
                <span className="text-[11px] text-slate-400 mr-1">Pilihan Cepat:</span>
                {[155, 160, 165, 170, 175, 180].map((presetH) => (
                  <button
                    key={presetH}
                    type="button"
                    onClick={() => setSurveyData(p => ({ ...p, height: presetH }))}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all border ${
                      surveyData.height === presetH
                        ? 'bg-lime-500 border-lime-500 text-slate-950 shadow-sm'
                        : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:border-lime-400'
                    }`}
                  >
                    {presetH} cm
                  </button>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 4: BERAT BADAN (Slider & display angka 35–140 kg)
           ========================================================= */}
        {currentSlide === 4 && (
          <div className="space-y-6 animate-fadeIn text-center">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Pertanyaan 4 dari 8
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Berapa Berat Badanmu Sekarang?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Berat badan adalah faktor penentu target takaran hidrasi harian serta proporsi kalori pembakaran.
              </p>
            </div>

            <div className="max-w-md mx-auto p-6 sm:p-8 rounded-[36px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 shadow-sm space-y-6">
              
              {/* Large Display & Stepper */}
              <div className="flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() => setSurveyData(p => ({ ...p, weight: Math.max(35, p.weight - 1) }))}
                  className="w-12 h-12 rounded-2xl bg-white dark:bg-navy-900 shadow-sm border border-slate-200 dark:border-navy-700 font-black text-slate-800 dark:text-white hover:bg-lime-50 transition-all flex items-center justify-center text-xl active:scale-95"
                >
                  -
                </button>

                <div className="flex items-baseline justify-center">
                  <span className="font-gliker text-6xl font-black text-slate-900 dark:text-white">
                    {surveyData.weight}
                  </span>
                  <span className="text-base font-bold text-slate-400 ml-1.5">kg</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSurveyData(p => ({ ...p, weight: Math.min(140, p.weight + 1) }))}
                  className="w-12 h-12 rounded-2xl bg-white dark:bg-navy-900 shadow-sm border border-slate-200 dark:border-navy-700 font-black text-slate-800 dark:text-white hover:bg-lime-50 transition-all flex items-center justify-center text-xl active:scale-95"
                >
                  +
                </button>
              </div>

              {/* Slider 35 - 140 kg */}
              <div className="space-y-2">
                <input
                  type="range"
                  min="35"
                  max="140"
                  step="1"
                  value={surveyData.weight}
                  onChange={(e) => setSurveyData(p => ({ ...p, weight: Number(e.target.value) }))}
                  className="w-full accent-lime-500 cursor-pointer h-2.5 bg-slate-200 dark:bg-navy-700 rounded-lg"
                />
                <div className="flex justify-between text-[11px] font-semibold text-slate-400 px-1">
                  <span>35 kg</span>
                  <span className="text-lime-600 dark:text-lime-400 font-bold">Ideal: 55–75 kg</span>
                  <span>140 kg</span>
                </div>
              </div>

              {/* Quick Select Buttons */}
              <div className="flex items-center justify-center gap-2 flex-wrap pt-2">
                <span className="text-[11px] text-slate-400 mr-1">Pilihan Cepat:</span>
                {[45, 52, 60, 68, 75, 85].map((presetW) => (
                  <button
                    key={presetW}
                    type="button"
                    onClick={() => setSurveyData(p => ({ ...p, weight: presetW }))}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-all border ${
                      surveyData.weight === presetW
                        ? 'bg-lime-500 border-lime-500 text-slate-950 shadow-sm'
                        : 'bg-white dark:bg-navy-900 border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300 hover:border-lime-400'
                    }`}
                  >
                    {presetW} kg
                  </button>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 5: KALKULASI REAL-TIME (Indeks BMI & Target Minum Harian Ideal)
           ========================================================= */}
        {currentSlide === 5 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Live Feedback Biometrik
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Hasil Analisis Biometrik Tubuhmu
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Berdasarkan tinggi {surveyData.height} cm dan berat {surveyData.weight} kg, berikut adalah indikator kesehatan real-timemu:
              </p>
            </div>

            {/* 2 Big Insight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              
              {/* Card 1: Indeks BMI */}
              <div className="p-6 rounded-[32px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Scale className="w-4 h-4 text-lime-600" />
                      Indeks Massa Tubuh (BMI)
                    </span>
                    <span className={`text-[11px] font-extrabold px-3 py-0.5 rounded-full border ${bmiStatus.color}`}>
                      {bmiStatus.label}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 my-2">
                    <span className="font-gliker text-5xl font-black text-slate-900 dark:text-white">
                      {bmiValue}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">kg/m²</span>
                  </div>

                  {/* Visual BMI Bar Gauge */}
                  <div className="space-y-1.5 pt-2">
                    <div className="w-full h-3 rounded-full bg-gradient-to-r from-amber-400 via-lime-400 via-emerald-400 via-orange-400 to-red-500 relative overflow-hidden">
                      <div 
                        className="absolute top-0 bottom-0 w-2 bg-slate-950 border-2 border-white rounded-full shadow-md"
                        style={{ left: `${Math.min(96, Math.max(4, bmiStatus.positionPercent))}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] font-bold text-slate-400">
                      <span>Kurang (&lt;18.5)</span>
                      <span className="text-lime-600">Ideal (18.5-24.9)</span>
                      <span>Berlebih (&ge;25)</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-navy-900/60 p-3 rounded-2xl border border-slate-200/60 dark:border-navy-700">
                  💡 <strong>Catatan:</strong> {bmiStatus.advice}
                </p>
              </div>

              {/* Card 2: Target Minum Harian Ideal */}
              <div className="p-6 rounded-[32px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Droplet className="w-4 h-4 text-blue-500" />
                      Target Minum Harian Ideal
                    </span>
                    <span className="text-[11px] font-extrabold px-3 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                      BB × 35 ml
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2 my-2">
                    <span className="font-gliker text-5xl font-black text-blue-600 dark:text-blue-400">
                      {recommendedWater.toLocaleString('id-ID')}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">ML / hari</span>
                  </div>

                  {/* Equivalent Cup Breakdown */}
                  <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/60 flex items-center gap-3">
                    <span className="text-2xl">🥛</span>
                    <div className="text-xs">
                      <span className="font-bold text-slate-800 dark:text-white block">
                        Setara ~{glassCount} Gelas Air per Hari
                      </span>
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        Berdasarkan wadah standar 200 ml, terdistribusi dari pagi hingga malam.
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-navy-900/60 p-3 rounded-2xl border border-slate-200/60 dark:border-navy-700">
                  💧 <strong>Target Terkunci:</strong> Angka ini akan otomatis mengisi target harian di fitur <em>Jadwal Tidur &amp; Target Air</em>.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 6: TINGKAT AKTIVITAS (4 pilihan interaktif)
           ========================================================= */}
        {currentSlide === 6 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Pertanyaan 5 dari 8
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Seberapa Aktif Rutinitas Harianmu?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Pilih kondisi yang paling menggambarkan aktivitas fisikmu sehari-hari.
              </p>
            </div>

            {/* 4 Cards for Activity Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {activityOptions.map((opt) => {
                const isSelected = surveyData.activityLevel === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setSurveyData(p => ({ ...p, activityLevel: opt.id }))}
                    className={`p-4 sm:p-5 rounded-3xl border cursor-pointer transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? 'bg-lime-50 dark:bg-lime-950/30 border-lime-500 shadow-lg shadow-lime-500/10 ring-2 ring-lime-500'
                        : 'bg-white dark:bg-navy-800/80 border-slate-200/80 dark:border-navy-700 hover:border-lime-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{opt.icon}</span>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                            {opt.title}
                          </h4>
                          <span className="text-[10px] font-semibold text-lime-600 dark:text-lime-400">
                            {opt.badge}
                          </span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                        isSelected 
                          ? 'bg-lime-500 border-lime-500 text-slate-950' 
                          : 'border-slate-300 dark:border-navy-600 bg-transparent'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {opt.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 7: WAKTU LUANG PER-HARI (4 pilihan kartu durasi)
           ========================================================= */}
        {currentSlide === 7 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Pertanyaan 6 dari 8
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Berapa Banyak Waktu Luang per-Hari?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Berapa banyak waktu luang yang Anda miliki untuk berolahraga setiap hari?
              </p>
            </div>

            {/* 4 Cards for Free Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {freeTimeOptions.map((opt) => {
                const isSelected = surveyData.freeTimePerDay === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => setSurveyData(p => ({ ...p, freeTimePerDay: opt.id }))}
                    className={`p-4 sm:p-5 rounded-3xl border cursor-pointer transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? 'bg-lime-50 dark:bg-lime-950/30 border-lime-500 shadow-lg shadow-lime-500/10 ring-2 ring-lime-500'
                        : 'bg-white dark:bg-navy-800/80 border-slate-200/80 dark:border-navy-700 hover:border-lime-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-navy-900 flex items-center justify-center shrink-0">
                          <Clock className="w-5 h-5 text-lime-600 dark:text-lime-400" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                            {opt.title}
                          </h4>
                          <span className="text-[10px] font-semibold text-slate-400">
                            {opt.subtitle}
                          </span>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                        isSelected 
                          ? 'bg-lime-500 border-lime-500 text-slate-950' 
                          : 'border-slate-300 dark:border-navy-600 bg-transparent'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                    <div className="space-y-1.5 mt-1">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {opt.desc}
                      </p>
                      <span className="inline-block text-[10px] font-bold text-lime-700 dark:text-lime-300 bg-lime-100/70 dark:bg-lime-950/50 px-2 py-0.5 rounded-full">
                        {opt.badge}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 8: INDOOR ATAU OUTDOOR (2 kartu pilihan komparatif)
           ========================================================= */}
        {currentSlide === 8 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                Pertanyaan 7 dari 8
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Aktivitas Indoor atau Outdoor?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
                Pilih tempat latihan utama yang paling nyaman untukmu. Rekomendasi di Dashboard akan disesuaikan dengan pilihan ini.
              </p>
            </div>

            {/* 2 Big Comparison Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              
              {/* Indoor Card */}
              <div
                onClick={() => setSurveyData(p => ({ ...p, preferredLocation: 'indoor' }))}
                className={`p-6 rounded-[32px] border cursor-pointer transition-all relative flex flex-col justify-between ${
                  surveyData.preferredLocation === 'indoor'
                    ? 'bg-lime-50 dark:bg-lime-950/30 border-lime-500 shadow-xl shadow-lime-500/15 ring-2 ring-lime-500'
                    : 'bg-white dark:bg-navy-800/80 border-slate-200/80 dark:border-navy-700 hover:border-lime-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-lime-100 dark:bg-lime-900/40 text-lime-700 dark:text-lime-300 flex items-center justify-center text-xl">
                      <Home className="w-6 h-6" />
                    </div>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                      surveyData.preferredLocation === 'indoor' 
                        ? 'bg-lime-500 border-lime-500 text-slate-950' 
                        : 'border-slate-300 dark:border-navy-600 bg-transparent'
                    }`}>
                      {surveyData.preferredLocation === 'indoor' && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </div>

                  <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white mb-1">
                    Indoor (Di Dalam Rumah)
                  </h3>
                  <p className="text-xs font-semibold text-lime-600 dark:text-lime-400 mb-2.5">
                    Praktis, Fleksibel, Kapan Saja
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    Latihan mandiri di kamar atau ruang keluarga tanpa perlu keluar rumah. Cocok untuk workout bodyweight, push up, sit up, sumo squat, dan senam matras.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-white/70 dark:bg-navy-900/60 border border-slate-200/60 dark:border-navy-700/60 text-[11px] text-slate-600 dark:text-slate-300">
                  ✨ <strong>Rekomendasi Dashboard:</strong> Tab <em>"Didalam Rumah"</em> langsung siap diprioritaskan.
                </div>
              </div>

              {/* Outdoor Card */}
              <div
                onClick={() => setSurveyData(p => ({ ...p, preferredLocation: 'outdoor' }))}
                className={`p-6 rounded-[32px] border cursor-pointer transition-all relative flex flex-col justify-between ${
                  surveyData.preferredLocation === 'outdoor'
                    ? 'bg-lime-50 dark:bg-lime-950/30 border-lime-500 shadow-xl shadow-lime-500/15 ring-2 ring-lime-500'
                    : 'bg-white dark:bg-navy-800/80 border-slate-200/80 dark:border-navy-700 hover:border-lime-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xl">
                      <Trees className="w-6 h-6" />
                    </div>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                      surveyData.preferredLocation === 'outdoor' 
                        ? 'bg-lime-500 border-lime-500 text-slate-950' 
                        : 'border-slate-300 dark:border-navy-600 bg-transparent'
                    }`}>
                      {surveyData.preferredLocation === 'outdoor' && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                  </div>

                  <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white mb-1">
                    Outdoor (Di Luar Rumah)
                  </h3>
                  <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2.5">
                    Udara Segar, Lapang & Dinamis
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    Menikmati udara segar dan ruang terbuka di taman kota atau rute sekitar rumah. Mengutamakan jalan santai teratur, jalan kaki cepat, dan jogging.
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-white/70 dark:bg-navy-900/60 border border-slate-200/60 dark:border-navy-700/60 text-[11px] text-slate-600 dark:text-slate-300">
                  🌳 <strong>Rekomendasi Dashboard:</strong> Tab <em>"Diluar Rumah"</em> langsung diprioritaskan.
                </div>
              </div>

            </div>
          </div>
        )}

        {/* =========================================================
            SLIDE 9: TARGET TANTANGAN (30 / 60 / 90 / LAINNYA)
           ========================================================= */}
        {currentSlide === 9 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center max-w-lg mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                <Trophy className="w-3.5 h-3.5 text-lime-600" />
                Target Komitmen Sehat
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Berapa Lama Target Tantanganmu?
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
                Pilih durasi tantangan kebiasaan harian yang ingin kamu capai. Target ini akan langsung tampil di dashboard.
              </p>
            </div>

            {/* 4 Cards: 30 Hari, 60 Hari, 90 Hari, Lainnya */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {challengeOptions.map((opt) => {
                const isSelected = surveyData.challengeChoice === opt.id;
                return (
                  <div
                    key={opt.id}
                    onClick={() => {
                      if (opt.id === 'custom') {
                        setSurveyData(p => ({
                          ...p,
                          challengeChoice: 'custom',
                          challengeDay: p.customChallengeDays ? Number(p.customChallengeDays) : 90
                        }));
                      } else {
                        setSurveyData(p => ({
                          ...p,
                          challengeChoice: opt.id,
                          challengeDay: opt.days
                        }));
                      }
                    }}
                    className={`cursor-pointer rounded-3xl p-5 border-2 transition-all relative select-none flex flex-col justify-between ${
                      isSelected
                        ? 'border-lime-500 bg-lime-50/70 dark:bg-lime-950/40 shadow-lg shadow-lime-500/10 ring-2 ring-lime-500/20'
                        : 'border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 hover:border-lime-400/60 hover:bg-slate-50/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-3xl">{opt.icon}</span>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                          isSelected 
                            ? 'bg-lime-500 text-slate-950' 
                            : 'bg-slate-100 dark:bg-navy-700 text-slate-600 dark:text-slate-300'
                        }`}>
                          {opt.badge}
                        </span>
                      </div>
                      <h3 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                        {opt.title}
                      </h3>
                      <p className="text-xs font-semibold text-lime-700 dark:text-lime-400 mt-0.5">
                        {opt.subtitle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                        {opt.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-700/60 flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-slate-400">
                        {opt.id === 'custom' ? (surveyData.customChallengeDays ? `${surveyData.customChallengeDays} Hari` : 'Kustom hari') : `${opt.days} Hari`}
                      </span>
                      {isSelected ? (
                        <span className="w-5 h-5 rounded-full bg-lime-500 text-slate-950 flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="w-5 h-5 rounded-full border border-slate-300 dark:border-navy-600" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* If 'custom' is selected, show numeric input */}
            {surveyData.challengeChoice === 'custom' && (
              <div className="p-4 rounded-3xl bg-slate-50 dark:bg-navy-800/80 border-2 border-lime-500/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <Target className="w-4 h-4 text-lime-600 dark:text-lime-400" />
                    <span>Tentukan Jumlah Hari Tantangan</span>
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Masukkan durasi tantangan yang ingin kamu jalani (minimal 7 hari, maksimal 365 hari).
                  </p>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <input
                    type="number"
                    min="7"
                    max="365"
                    value={surveyData.customChallengeDays || ''}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setSurveyData(p => ({
                        ...p,
                        customChallengeDays: e.target.value,
                        challengeDay: val > 0 ? val : 90
                      }));
                    }}
                    placeholder="cth. 45"
                    className="w-28 px-4 py-2.5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-300 dark:border-navy-600 text-slate-900 dark:text-white font-bold text-center text-base focus:ring-2 focus:ring-lime-500 outline-none"
                  />
                  <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Hari</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            SLIDE 10: RANGKUMAN & KONFIRMASI AKHIR
           ========================================================= */}
        {currentSlide === 10 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="text-center max-w-lg mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-lime-600" />
                Semua Pertanyaan Selesai!
              </span>
              <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Rencana Sehatmu Siap, {accountData?.username || 'Sahabat Sehat'}!
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
                Aplikasi SehatHarian telah selesai dikonfigurasi berdasarkan seluruh jawaban surveimu.
              </p>
            </div>

            {/* 5 Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              
              {/* Target Air Minum */}
              <div className="p-4 rounded-3xl bg-slate-50 dark:bg-navy-800 border border-slate-200/70 dark:border-navy-700 text-center space-y-1">
                <Droplet className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 block font-semibold">Target Air Harian</span>
                <span className="font-gliker text-xl font-black text-slate-900 dark:text-white">
                  {recommendedWater.toLocaleString('id-ID')}
                </span>
                <span className="text-[10px] text-slate-400 block">ML / hari</span>
              </div>

              {/* Status BMI */}
              <div className="p-4 rounded-3xl bg-slate-50 dark:bg-navy-800 border border-slate-200/70 dark:border-navy-700 text-center space-y-1">
                <Scale className="w-5 h-5 text-lime-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 block font-semibold">Indeks BMI</span>
                <span className="font-gliker text-xl font-black text-slate-900 dark:text-white">
                  {bmiValue}
                </span>
                <span className="text-[10px] text-lime-600 dark:text-lime-400 font-bold block truncate">
                  {bmiStatus.label}
                </span>
              </div>

              {/* Fokus Latihan */}
              <div className="p-4 rounded-3xl bg-slate-50 dark:bg-navy-800 border border-slate-200/70 dark:border-navy-700 text-center space-y-1">
                {surveyData.preferredLocation === 'indoor' ? (
                  <Home className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                ) : (
                  <Trees className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                )}
                <span className="text-[10px] text-slate-400 block font-semibold">Fokus Latihan</span>
                <span className="font-gliker text-lg font-black text-slate-900 dark:text-white truncate block">
                  {surveyData.preferredLocation === 'indoor' ? 'Indoor' : 'Outdoor'}
                </span>
                <span className="text-[10px] text-slate-400 block">
                  {isLansia ? 'Khusus Lansia' : 'Dewasa Aktif'}
                </span>
              </div>

              {/* Waktu Luang */}
              <div className="p-4 rounded-3xl bg-slate-50 dark:bg-navy-800 border border-slate-200/70 dark:border-navy-700 text-center space-y-1">
                <Clock className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 block font-semibold">Waktu Luang</span>
                <span className="font-gliker text-lg font-black text-slate-900 dark:text-white block">
                  {surveyData.freeTimePerDay}
                </span>
                <span className="text-[10px] text-slate-400 block">Durasi Sesi</span>
              </div>

              {/* Target Hari Tantangan */}
              <div className="p-4 rounded-3xl bg-slate-50 dark:bg-navy-800 border border-slate-200/70 dark:border-navy-700 text-center space-y-1 col-span-2 sm:col-span-1">
                <Trophy className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 block font-semibold">Hari Tantangan</span>
                <span className="font-gliker text-xl font-black text-slate-900 dark:text-white block">
                  {surveyData.challengeDay}
                </span>
                <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold block">
                  Periode {surveyData.challengeDay} Hari
                </span>
              </div>

            </div>

            {/* Motivational Banner */}
            <div className="p-4 rounded-3xl bg-gradient-to-r from-slate-900 via-navy-900 to-slate-900 text-white flex items-center gap-3.5 shadow-lg">
              <div className="w-10 h-10 rounded-2xl bg-lime-400 text-slate-950 flex items-center justify-center shrink-0 font-bold">
                <Heart className="w-5 h-5 fill-slate-950" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-white">Tantangan Konsistensi {surveyData.challengeDay} Hari Dimulai!</h4>
                <p className="text-slate-300 text-[11px] mt-0.5">
                  Setiap presensi harian, jam tidur, dan video gerakan yang kamu tonton akan langsung dihitung ke grafik evaluasi mingguanmu.
                </p>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Action Footer Navigation Buttons */}
      <div className="pt-6 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between gap-3">
        {currentSlide > 1 ? (
          <button
            type="button"
            onClick={handlePrev}
            className="px-5 py-3 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-all flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onBackToAccount}
            className="px-5 py-3 rounded-full text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800 transition-all"
          >
            Ubah Data Akun
          </button>
        )}

        <button
          type="button"
          onClick={handleNext}
          disabled={isSubmitting}
          className="px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-lime-500 hover:bg-lime-400 active:scale-95 text-slate-950 shadow-md shadow-lime-500/20 transition-all flex items-center gap-2"
        >
          {currentSlide === totalSlides ? (
            <span>{isSubmitting ? 'Mempersiapkan Dashboard...' : 'Mulai Hidup Sehat & Masuk Dashboard'}</span>
          ) : (
            <>
              <span>Lanjut</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

    </div>
  );
};

export default OnboardingSurvey;