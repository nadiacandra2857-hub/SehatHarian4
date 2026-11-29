import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Droplet, 
  Dumbbell, 
  Utensils, 
  Moon, 
  TrendingUp, 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  Award, 
  Clock, 
  User, 
  ChevronRight, 
  Sparkles,
  Heart,
  MessageCircle,
  Send,
  ExternalLink,
  Info,
  Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('minum'); // 'minum' | 'workout' | 'resep' | 'tidur' | 'evaluasi'
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const serviceTabs = [
    { id: 'minum', label: 'Air Minum', icon: Droplet },
    { id: 'workout', label: 'Workout', icon: Dumbbell },
    { id: 'resep', label: 'Resep Sehat', icon: Utensils },
    { id: 'tidur', label: 'Pola Tidur', icon: Moon },
    { id: 'evaluasi', label: 'Evaluasi', icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-[#f3f6fa] dark:bg-[#070e1b] text-slate-800 dark:text-slate-100 font-sans selection:bg-emerald-500 selection:text-white py-4 sm:py-6 px-3 sm:px-6 lg:px-10 transition-colors duration-200">
      
      {/* ========================================================================= */}
      {/* 1. FLOATING PILL NAVBAR (Layout persis referensi baris atas) */}
      {/* ========================================================================= */}
      <header className="max-w-7xl mx-auto mb-5 sm:mb-6">
        <nav className="bg-white/95 dark:bg-navy-900/95 backdrop-blur-md rounded-full px-5 sm:px-8 py-3.5 sm:py-4 shadow-sm border border-slate-200/70 dark:border-navy-800 flex items-center justify-between transition-all">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center p-1.5 shadow-sm group-hover:scale-105 transition-transform">
              <img 
                src="/assets/LogoSehatHarian.png" 
                alt="Logo SehatHarian" 
                className="w-full h-full object-contain" 
              />
            </div>
            <span className="font-gliker text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Sehat<span className="text-emerald-500">Harian</span>
            </span>
          </Link>

          {/* Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center gap-7 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <a href="#layanan" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Layanan
            </a>
            <a href="#cara-kerja" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Cara Kerja
            </a>
            <a href="#fitur" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Fitur Unggulan
            </a>
            <a href="#standar" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Standar Medis
            </a>
            <a href="#kontak" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
              Kontak
            </a>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Language / Region Badge */}
            <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-navy-800 border border-slate-200/60 dark:border-navy-700">
              <span>🇮🇩 ID</span>
            </div>

            <Link
              to="/login"
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              Masuk
            </Link>

            <Link
              to="/signup"
              className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-slate-950 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
            >
              Mulai Sekarang
            </Link>
          </div>
        </nav>
      </header>

      {/* ========================================================================= */}
      {/* 2. HERO SECTION (Dark Navy Card dengan Headline & Hero Image) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto mb-6">
        <div className="bg-[#0b1728] dark:bg-[#08101d] rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-xl border border-slate-800/80">
          
          {/* Subtle Ambient Background Gradients */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Platform Tantangan Kebiasaan Hidup Sehat</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-gliker text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.12] tracking-tight">
                Bangun Kebiasaan<br />
                Hidup Sehat Bersama<br />
                <span className="text-[#34d399] dark:text-[#4ade80]">
                  Konsisten & Terukur
                </span>
              </h1>

              {/* Subtitle Description */}
              <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
                Bantu Anda mencapai target minum harian, olahraga teratur, nutrisi seimbang, dan tidur berkualitas dengan panduan personal harian yang adaptif.
              </p>

              {/* CTA Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/signup"
                  className="px-8 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/25 active:scale-95 transition-all flex items-center gap-2.5"
                >
                  <span>Mulai Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="px-6 py-3.5 sm:py-4 rounded-full font-bold text-xs sm:text-sm bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white transition-all flex items-center gap-3 active:scale-95"
                >
                  <span className="w-7 h-7 rounded-full bg-white text-slate-900 flex items-center justify-center pl-0.5 shadow-sm">
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </span>
                  <span>Tonton Panduan</span>
                </button>
              </div>

              {/* Bottom 3 Quick Highlights Row */}
              <div className="pt-4 sm:pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <Droplet className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Target Hidrasi</h4>
                    <span className="text-[11px] text-slate-400">Kalkulasi presisi</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <Dumbbell className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Workout Terarah</h4>
                    <span className="text-[11px] text-slate-400">Video latihan 45m</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Resep Bergizi</h4>
                    <span className="text-[11px] text-slate-400">8 menu teruji</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-none">
                
                {/* Glow ring */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-500/30 to-teal-400/20 rounded-[32px] blur-xl opacity-75" />

                {/* Main Hero Photo Container */}
                <div className="relative rounded-[30px] overflow-hidden border border-white/15 bg-slate-900/60 shadow-2xl aspect-[4/3] sm:aspect-[4/3] group">
                  <img
                    src="/assets/LandingPage/hero_health.jpg"
                    alt="SehatHarian Lifestyle"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1728]/80 via-transparent to-transparent" />

                  {/* Floating Pill Badge on Hero Image */}
                  <div className="absolute bottom-5 left-5 right-5 p-3.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                        <Check className="w-4 h-4" />
                      </span>
                      <div>
                        <span className="text-xs font-bold block">100% Kebiasaan Terjaga</span>
                        <span className="text-[10px] text-emerald-200">Presensi harian konsisten</span>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-white/20 text-white">
                      Aktif
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. LAYANAN KAMI / BENTO SERVICES GRID (Layout persis referensi tengah) */}
      {/* ========================================================================= */}
      <section id="layanan" className="max-w-7xl mx-auto mb-6">
        <div className="bg-white dark:bg-navy-900 rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 lg:p-14 border border-slate-200/80 dark:border-navy-800 shadow-sm">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column (5 Cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold text-xs uppercase tracking-widest">
                    Layanan Kami
                  </span>
                  <span className="w-8 h-0.5 bg-emerald-500 rounded-full" />
                </div>

                <h2 className="font-gliker text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.2]">
                  Siklus Lengkap Menjaga Pola Hidup Sehat
                </h2>

                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Kami mengintegrasikan setiap aspek kebutuhan kesehatan harian Anda — mulai dari perhitungan hidrasi otomatis, panduan olahraga terstruktur, resep nutrisi gizi seimbang, hingga pola istirahat berkualitas.
                </p>

                <div className="pt-2">
                  <Link
                    to="/signup"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-slate-950 shadow-md shadow-emerald-500/20 transition-all active:scale-95"
                  >
                    <span>Mulai Konsultasi Program</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Interactive Icon Selector Bar (5 Icons persis referensi) */}
              <div className="pt-4 border-t border-slate-100 dark:border-navy-800">
                <div className="flex items-center gap-3">
                  {serviceTabs.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all ${
                          isActive
                            ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 scale-105'
                            : 'bg-slate-100 dark:bg-navy-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-navy-700'
                        }`}
                        title={item.label}
                      >
                        <Icon className="w-5 h-5" />
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right 2x2 Bento Grid Cards (7 Cols) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              
              {/* Card 1: Target Hidrasi & Minum (Dark card dengan photo overlay) */}
              <div className="group rounded-[30px] p-6 text-white relative overflow-hidden shadow-sm flex flex-col justify-between min-h-[220px] bg-slate-900 border border-slate-800">
                <img
                  src="/assets/LandingPage/feature_water.jpg"
                  alt="Target Minum Air"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                <div className="relative z-10 space-y-1">
                  <h3 className="font-gliker text-lg font-bold text-white">
                    Target Hidrasi & Minum
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-[220px]">
                    Kalkulasi otomatis kebutuhan cairan harian dengan pembagian jadwal minum teratur.
                  </p>
                </div>

                <div className="relative z-10 pt-4 flex items-center justify-between">
                  <span className="text-[11px] text-emerald-400 font-semibold">24 Jam Reset Otomatis</span>
                  <Link
                    to="/signup"
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white text-white hover:text-slate-900 flex items-center justify-center transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Card 2: Workout Terarah (Aksen Emerald/Mint Card persis referensi orange card) */}
              <div className="group rounded-[30px] p-6 text-white relative overflow-hidden shadow-md flex flex-col justify-between min-h-[220px] bg-gradient-to-br from-emerald-500 to-teal-600 border border-emerald-400/40">
                <div className="relative z-10 space-y-1">
                  <h3 className="font-gliker text-lg font-bold text-white">
                    Workout Terarah
                  </h3>
                  <p className="text-xs text-emerald-100 leading-relaxed max-w-[220px]">
                    Video gerakan terstruktur untuk kategori dalam rumah, luar rumah, dan khusus lansia.
                  </p>
                </div>

                <div className="relative z-10 pt-4 flex items-center justify-between">
                  <span className="text-[11px] text-white/90 font-semibold">Durasi 45 Menit</span>
                  <Link
                    to="/signup"
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white text-white hover:text-emerald-700 flex items-center justify-center transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Card 3: Resep Makanan Bergizi */}
              <div className="group rounded-[30px] p-6 text-slate-900 dark:text-white relative overflow-hidden shadow-sm flex flex-col justify-between min-h-[220px] bg-slate-50 dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700">
                <div className="relative z-10 space-y-1">
                  <h3 className="font-gliker text-lg font-bold text-slate-900 dark:text-white">
                    Resep Makanan Bergizi
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[220px]">
                    8 menu teruji lengkap dengan takaran bahan, kalori terukur, dan panduan memasak.
                  </p>
                </div>

                <div className="relative z-10 pt-4 flex items-center justify-between">
                  <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">Gizi Medis Seimbang</span>
                  <Link
                    to="/signup"
                    className="w-8 h-8 rounded-full bg-slate-200 dark:bg-navy-700 hover:bg-emerald-500 hover:text-slate-950 flex items-center justify-center transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Card 4: Jadwal Tidur Berkualitas (Dark Card dengan photo) */}
              <div className="group rounded-[30px] p-6 text-white relative overflow-hidden shadow-sm flex flex-col justify-between min-h-[220px] bg-slate-900 border border-slate-800">
                <img
                  src="/assets/LandingPage/feature_workout.jpg"
                  alt="Tidur & Pemulihan"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                <div className="relative z-10 space-y-1">
                  <h3 className="font-gliker text-lg font-bold text-white">
                    Jadwal Tidur Berkualitas
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-[220px]">
                    Disiplin jam istirahat dengan evaluasi dampak durasi tidur minimal 5 jam setiap malam.
                  </p>
                </div>

                <div className="relative z-10 pt-4 flex items-center justify-between">
                  <span className="text-[11px] text-teal-300 font-semibold">Alarm & Evaluasi Medis</span>
                  <Link
                    to="/signup"
                    className="w-8 h-8 rounded-full bg-white/20 hover:bg-white text-white hover:text-slate-900 flex items-center justify-center transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>

          </div>

          {/* ========================================================================= */}
          {/* 4. DUA MINI BENTO HIGHLIGHTS (Bawah 2x2 Grid) */}
          {/* ========================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-6 pt-6 border-t border-slate-100 dark:border-navy-800">
            
            {/* Left Card: Rekomendasi Berbasis Profil & Konsultan (Dark Card dengan foto coach) */}
            <div className="lg:col-span-7 bg-[#0b1728] dark:bg-[#070e1b] rounded-[30px] p-6 sm:p-7 text-white flex flex-col sm:flex-row items-center justify-between gap-6 overflow-hidden relative border border-slate-800">
              
              <div className="space-y-3 max-w-sm">
                <h4 className="font-gliker text-xl font-bold text-white">
                  Rekomendasi Berbasis Profil
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Target air minum, durasi tidur, dan intensitas olahraga dipersonalisasi sesuai kategori usia (dewasa/lansia) dan rutinitas harianmu.
                </p>

                <div className="pt-2 flex items-center gap-2">
                  <span className="text-[11px] text-slate-400 font-semibold">Tanya Komunitas:</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-emerald-400 flex items-center justify-center cursor-pointer transition-colors" title="WhatsApp">
                      <MessageCircle className="w-3.5 h-3.5" />
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-teal-300 flex items-center justify-center cursor-pointer transition-colors" title="Telegram">
                      <Send className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Foto Coach Profesional */}
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-emerald-400/40 shrink-0 shadow-lg">
                <img
                  src="/assets/LandingPage/coach_portrait.jpg"
                  alt="Wellness Coach"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>

            {/* Right Card: Dipercaya Komunitas Hidup Sehat (Avatar Overlap Stack) */}
            <div className="lg:col-span-5 bg-slate-50 dark:bg-navy-800/60 rounded-[30px] p-6 sm:p-7 border border-slate-200/80 dark:border-navy-700 flex flex-col justify-between space-y-4">
              
              <div className="space-y-2">
                <h4 className="font-gliker text-xl font-bold text-slate-900 dark:text-white">
                  Dipercaya Ribuan Pengguna
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Lebih dari 10.000+ individu aktif membangun disiplin hidup sehat bersama SehatHarian setiap harinya.
                </p>
              </div>

              {/* Avatar stack + badge */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2.5 overflow-hidden">
                  <img
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-white dark:ring-navy-900 object-cover"
                    src="/assets/dashboard/work1.png"
                    alt="User 1"
                  />
                  <img
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-white dark:ring-navy-900 object-cover"
                    src="/assets/dashboard/work2.png"
                    alt="User 2"
                  />
                  <img
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-white dark:ring-navy-900 object-cover"
                    src="/assets/dashboard/work3.png"
                    alt="User 3"
                  />
                  <img
                    className="inline-block h-9 w-9 rounded-full ring-2 ring-white dark:ring-navy-900 object-cover"
                    src="/assets/gambar1.jpg"
                    alt="User 4"
                  />
                </div>
                
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-slate-950 shadow-sm">
                  +10.000 Aktif
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. CARA KAMI BEKERJA (Horizontal 5-Steps Process Pipeline) */}
      {/* ========================================================================= */}
      <section id="cara-kerja" className="max-w-7xl mx-auto mb-6">
        <div className="bg-[#0b1728] dark:bg-[#070e1b] rounded-[36px] sm:rounded-[44px] p-8 sm:p-12 text-white border border-slate-800 shadow-xl">
          
          <div className="flex items-center gap-2 mb-8">
            <span className="text-emerald-400 font-bold text-xs uppercase tracking-widest">
              Cara Kami Bekerja
            </span>
            <span className="w-8 h-0.5 bg-emerald-500 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
            
            {/* Step 1 */}
            <div className="space-y-3 relative">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-emerald-400 font-black text-lg">
                1
              </div>
              <h4 className="font-bold text-sm text-white">Isi Profil Anda</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pilih kategori usia, aktivitas harian, dan waktu luang untuk kalibrasi target.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-3 relative">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-emerald-400 font-black text-lg">
                2
              </div>
              <h4 className="font-bold text-sm text-white">Terima Target Harian</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Sistem menghitung otomatis kebutuhan air minum, kalori, dan jadwal tidur ideal.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-3 relative">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-emerald-400 font-black text-lg">
                3
              </div>
              <h4 className="font-bold text-sm text-white">Jalani Tantangan</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Lakukan presensi harian, catat minum air per gelas, dan ikuti panduan workout.
              </p>
            </div>

            {/* Step 4 */}
            <div className="space-y-3 relative">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-emerald-400 font-black text-lg">
                4
              </div>
              <h4 className="font-bold text-sm text-white">Evaluasi Mingguan</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Pantau grafik kemajuan 7 hari dengan catatan evaluasi dan motivasi personal.
              </p>
            </div>

            {/* Step 5 */}
            <div className="space-y-3 relative">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black text-lg shadow-lg shadow-emerald-500/20">
                5
              </div>
              <h4 className="font-bold text-sm text-emerald-400">Raih Pola Sehat</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Tubuh bugar berenergi dengan kebiasaan disiplin yang bertahan jangka panjang.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. DUA LARGE SHOWCASE CARDS (Side-by-side Bento Persis Referensi) */}
      {/* ========================================================================= */}
      <section id="standar" className="max-w-7xl mx-auto mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1 (Left): Pelacakan Progres Real-Time (Laptop/Mobile Mockup) */}
          <div className="bg-white dark:bg-navy-900 rounded-[36px] p-8 sm:p-10 border border-slate-200/80 dark:border-navy-800 shadow-sm flex flex-col justify-between space-y-6 overflow-hidden">
            <div className="space-y-2">
              <h3 className="font-gliker text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Pelacakan Progres Secara Real-Time
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Pantau catatan hidrasi harian, durasi tidur, dan streak presensi langsung di perangkat laptop maupun ponsel pintar Anda.
              </p>
              <div className="pt-1">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <span>Buka Dashboard Pengguna</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Mockup Frame */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200/60 dark:border-navy-800 bg-slate-900">
              <img
                src="/assets/LandingPage/dashboard_mockup.jpg"
                alt="SehatHarian Dashboard Mockup"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Card 2 (Right): Panduan Ilmiah & Berbasis Medis (Report Binder) */}
          <div className="bg-white dark:bg-navy-900 rounded-[36px] p-8 sm:p-10 border border-slate-200/80 dark:border-navy-800 shadow-sm flex flex-col justify-between space-y-6 overflow-hidden">
            <div className="space-y-2">
              <h3 className="font-gliker text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Panduan Ilmiah & Berbasis Medis
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Formula perhitungan dan rekomendasi kebiasaan disusun mengacu pada standar resmi Kementerian Kesehatan RI (SKI 2023) dan World Health Organization (WHO).
              </p>
              <div className="pt-1">
                <a
                  href="#standar"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <span>Pelajari Standar Riset Kami</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Mockup Frame */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200/60 dark:border-navy-800 bg-slate-100">
              <img
                src="/assets/LandingPage/medical_report.jpg"
                alt="Standar Medis dan Laporan Gizi"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. VALUE PROPOSITION BAR (Dark Navy Pill Strip 4 Items) */}
      {/* ========================================================================= */}
      <section className="max-w-7xl mx-auto mb-6">
        <div className="bg-[#0b1728] dark:bg-[#070e1b] rounded-[30px] p-6 sm:p-8 text-white border border-slate-800 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">100% Bebas Biaya</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Akses seluruh fitur tanpa biaya langganan tersembunyi.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">Privasi Terjamin</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Data kesehatan pribadi Anda tersimpan aman dan privat.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">Standar Medis Teruji</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Berbasis data Kemenkes SKI 2023 dan pedoman WHO.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">Pengingat 24 Jam</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Notifikasi cerdas tepat waktu untuk menjaga konsistensi.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. MODERN FOOTER (Layout persis referensi baris paling bawah) */}
      {/* ========================================================================= */}
      <footer id="kontak" className="max-w-7xl mx-auto">
        <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 border border-slate-200/70 dark:border-navy-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          
          {/* Left: Copyright */}
          <div>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              © SehatHarian, 2026.
            </span>{' '}
            Platform Tantangan Kebiasaan Hidup Sehat.
          </div>

          {/* Center: Kontak */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 font-medium text-slate-600 dark:text-slate-300">
            <span>📞 0800-1-SEHAT (Bebas Pulsa)</span>
            <span>✉️ kontak@sehatharian.id</span>
          </div>

          {/* Center-Right: Lokasi */}
          <div className="text-center md:text-left">
            Surabaya, Jawa Timur, Indonesia
          </div>

          {/* Right: Social icons */}
          <div className="flex items-center gap-2">
            <a
              href="https://wa.me"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-all"
              title="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="https://telegram.org"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 hover:bg-teal-500 hover:text-white text-slate-600 dark:text-slate-300 flex items-center justify-center transition-all"
              title="Telegram"
            >
              <Send className="w-4 h-4" />
            </a>
          </div>

        </div>
      </footer>

      {/* Video Modal Guide */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div 
            className="bg-white dark:bg-navy-900 rounded-[32px] max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 dark:border-navy-800 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-navy-800">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <Play className="w-4 h-4 fill-current" />
                </span>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  Panduan Singkat SehatHarian
                </h3>
              </div>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 flex items-center justify-center hover:bg-slate-200 transition-colors font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center relative">
              <video
                src="/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4"
                controls
                autoPlay
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-center">
              Mulai perjalanan sehatmu hari ini dengan mencatat presensi harian, menjaga hidrasi, mengikuti video workout, dan memilih menu gizi terkurasi.
            </p>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="px-6 py-2.5 rounded-full text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-600 transition-all shadow"
              >
                Tutup Panduan
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default LandingPage;