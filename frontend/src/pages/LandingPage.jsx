import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  Activity, 
  Moon, 
  Droplet, 
  Utensils, 
  Dumbbell, 
  TrendingUp, 
  Users, 
  ShieldCheck,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LavaLampBanner from '../components/common/LavaLampBanner';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard per docx
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const features = [
    {
      icon: Activity,
      title: 'Tantangan Harian Adaptif',
      desc: 'Membangun kebiasaan hidup sehat yang disesuaikan secara personal dengan rutinitasmu.'
    },
    {
      icon: Moon,
      title: 'Jadwal Tidur & Pengingat',
      desc: 'Pola istirahat disiplin dengan evaluasi dampak kualitas tidur berstandar minimal 5 jam.'
    },
    {
      icon: Droplet,
      title: 'Target & Pengingat Minum',
      desc: 'Kalkulasi kebutuhan hidrasi harian otomatis dengan pembagian jadwal minum teratur.'
    },
    {
      icon: Utensils,
      title: 'Resep Sehat Terkurasi',
      desc: 'Menu bergizi lezat dengan kalori terukur dan panduan memasak langkah demi langkah.'
    },
    {
      icon: Dumbbell,
      title: 'Workout Fleksibel',
      desc: 'Video latihan terarah untuk dalam rumah, luar rumah, maupun kategori khusus lansia.'
    },
    {
      icon: TrendingUp,
      title: 'Evaluasi Mingguan Otomatis',
      desc: 'Grafik konsistensi dan catatan evaluasi, solusi, serta motivasi perkembangan kesehatanmu.'
    }
  ];

  const targetAudiences = [
    { title: 'Pekerja di Luar Rumah', desc: 'Jadwal olahraga singkat dan hidrasi teratur di tengah mobilitas padat.' },
    { title: 'Pekerja dari Rumah (WFH)', desc: 'Gerakan aktif peregangan berkala dan menu sehat rendah kalori harian.' },
    { title: 'Orang Dewasa Produktif', desc: 'Manajemen stres, tidur cukup, dan stamina fit sepanjang hari kerja.' },
    { title: 'Golongan Lansia', desc: 'Latihan fleksibilitas sendi aman dengan menu makanan ramah pencernaan.' }
  ];

  const steps = [
    { step: '01', title: 'Daftar & Isi Profil', desc: 'Tentukan golongan kesibukan dan usia untuk mendapatkan rekomendasi yang presisi.' },
    { step: '02', title: 'Jalani Tantangan Harian', desc: 'Lakukan absen, capai target minum, tidur tepat waktu, dan selesaikan workout.' },
    { step: '03', title: 'Pantau Evaluasi Mingguan', desc: 'Dapatkan grafik kemajuan, catatan medis preventif, dan solusi peningkatan kesehatan.' }
  ];

  return (
    <div className="min-h-screen bg-[#f3f6fa] dark:bg-[#070d18] text-slate-800 dark:text-slate-100 flex flex-col selection:bg-lime-500 selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-navy-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-navy-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/LogoSehatHarian.png" 
              alt="Logo SehatHarian" 
              className="w-10 h-10 object-contain drop-shadow" 
            />
            <span className="font-gliker font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
              Sehat<span className="text-lime-500">Harian</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="px-6 py-2.5 rounded-full font-semibold text-sm text-slate-700 dark:text-slate-200 hover:text-lime-600 dark:hover:text-lime-400 transition-colors"
            >
              Masuk
            </Link>
            <Link
              to="/signup"
              className="px-6 py-2.5 rounded-full font-semibold text-sm bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-md shadow-lime-500/20 transition-all hover:scale-105"
            >
              Daftar
            </Link>
          </div>
        </div>
      </header>

      {/* Main Hero Banner with Animated Lava Lamp Effect */}
      <section className="max-w-7xl mx-auto px-6 pt-6 pb-12 w-full">
        <LavaLampBanner className="min-h-[440px] flex items-center p-8 sm:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center w-full">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-lime-400 text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                Platform Tantangan Kesehatan Adaptif
              </div>

              <h1 className="font-gliker text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15]">
                Selamat Datang di platform <span className="text-lime-400">SehatHarian</span>
              </h1>

              <p className="text-slate-200 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
                Yuk, mulai langkah sehatmu hari ini. Satu kebiasaan kecil sudah cukup untuk memulai! Bangun rutinitas tidur teratur, hidrasi seimbang, resep bergizi, dan workout menyenangkan.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base bg-lime-500 hover:bg-lime-400 text-slate-950 shadow-xl shadow-lime-500/30 transition-all transform hover:-translate-y-0.5"
                >
                  <span>Mulai Sekarang</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/login"
                  className="px-7 py-4 rounded-full font-semibold text-base bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white transition-all"
                >
                  Sudah Punya Akun
                </Link>
              </div>
            </div>

            {/* Athletes photo in banner */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 bg-lime-500/20 rounded-full blur-2xl transform scale-110" />
                <img 
                  src="/assets/dashboard/Banner1.jpg" 
                  alt="SehatHarian Hero" 
                  className="relative w-72 sm:w-80 rounded-3xl object-cover shadow-2xl border-2 border-white/20"
                />
              </div>
            </div>
          </div>
        </LavaLampBanner>
      </section>

      {/* Mengapa SehatHarian Section (Data Fakta Medis & SKI 2023 / WHO) */}
      <section className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="bg-white dark:bg-navy-900 rounded-[32px] p-8 sm:p-12 border border-slate-200/70 dark:border-navy-800 shadow-sm">
          <div className="max-w-3xl space-y-3">
            <span className="text-lime-600 dark:text-lime-400 font-bold text-xs uppercase tracking-widest">
              Latar Belakang & Realitas
            </span>
            <h2 className="font-gliker text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Mengapa SehatHarian Hadir?
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Membangun konsistensi hidup sehat adalah tantangan terbesar di era modern. Berdasarkan data resmi kesehatan publik:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-gradient-to-br from-emerald-50 to-lime-50/50 dark:from-navy-800/80 dark:to-navy-800/30 p-6 sm:p-8 rounded-3xl border border-emerald-100 dark:border-navy-700">
              <span className="text-4xl font-black text-emerald-600 dark:text-emerald-400">37,4%</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-2">
                Penduduk Indonesia Kurang Beraktivitas Fisik
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Menurut riset Survei Kesehatan Indonesia (SKI 2023), lebih dari sepertiga masyarakat usia 10 tahun ke atas menghabiskan waktu dengan pola hidup pasif/sedentary.
              </p>
              <div className="mt-4 pt-4 border-t border-emerald-200/60 dark:border-navy-700 text-xs text-slate-500 dark:text-slate-400">
                Sumber: Kementerian Kesehatan RI (SKI 2023)
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-50 to-blue-50/50 dark:from-navy-800/80 dark:to-navy-800/30 p-6 sm:p-8 rounded-3xl border border-sky-100 dark:border-navy-700">
              <span className="text-4xl font-black text-sky-600 dark:text-sky-400">31%</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-2">
                Orang Dewasa Dunia Tidak Memenuhi Standar Aktivitas
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Menurut WHO pada 2022, diperkirakan 1,8 miliar orang dewasa gagal mencapai rekomendasi minimal 150 menit aktivitas fisik intensitas sedang per minggu.
              </p>
              <div className="mt-4 pt-4 border-t border-sky-200/60 dark:border-navy-700 text-xs text-slate-500 dark:text-slate-400">
                Sumber: World Health Organization (WHO 2022)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur Unggulan (6 Kartu Ikon & Deskripsi) */}
      <section className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-lime-600 dark:text-lime-400 font-bold text-xs uppercase tracking-widest">
            Fitur Utama
          </span>
          <h2 className="font-gliker text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Solusi Menyeluruh untuk Rutinitas Harianmu
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base">
            Semua yang kamu perlukan untuk memantau tidur, hidrasi, menu makanan, olahraga, dan evaluasi dalam satu genggaman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div 
                key={idx}
                className="bg-white dark:bg-navy-900 p-8 rounded-[28px] border border-slate-200/70 dark:border-navy-800 shadow-sm hover:shadow-xl hover:border-lime-500/50 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-lime-100 dark:bg-lime-950/40 text-lime-600 dark:text-lime-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-lime-500 group-hover:text-slate-950 transition-all">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cocok untuk Siapa */}
      <section className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="bg-gradient-to-r from-[#0f1e33] to-[#152e4d] text-white rounded-[32px] p-8 sm:p-12 shadow-xl">
          <div className="max-w-2xl mb-8">
            <span className="text-lime-400 font-bold text-xs uppercase tracking-widest">Personalisasi</span>
            <h2 className="font-gliker text-3xl sm:text-4xl font-bold mt-2">
              Cocok Untuk Semua Kalangan
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              Sistem SehatHarian secara cerdas mengadaptasi konten dan resep berdasarkan profil spesifikmu:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetAudiences.map((aud, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors">
                <CheckCircle2 className="w-6 h-6 text-lime-400 mb-3" />
                <h4 className="font-bold text-base mb-1">{aud.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{aud.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cara Kerja (3 Langkah) */}
      <section className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-lime-600 dark:text-lime-400 font-bold text-xs uppercase tracking-widest">Alur Sederhana</span>
          <h2 className="font-gliker text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-2">
            Cara Kerja SehatHarian
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((st, i) => (
            <div key={i} className="bg-white dark:bg-navy-900 rounded-[28px] p-8 border border-slate-200/70 dark:border-navy-800 shadow-sm relative">
              <span className="font-gliker text-5xl font-black text-lime-500/20 dark:text-lime-400/20 block mb-4">
                {st.step}
              </span>
              <h3 className="font-bold text-xl text-slate-900 dark:text-white mb-2">{st.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ajakan Akhir & Footer */}
      <section className="max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="bg-lime-500 rounded-[32px] p-8 sm:p-12 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-lime-500/20">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="font-gliker text-3xl sm:text-4xl font-black">
              Siap Memulai Langkah Sehatmu?
            </h2>
            <p className="font-medium text-slate-900 max-w-xl text-sm sm:text-base">
              Daftar sekarang secara gratis dan rasakan perubahan kebugaran tubuh dalam 7 hari pertama.
            </p>
          </div>
          <Link
            to="/signup"
            className="px-8 py-4 rounded-full font-bold text-base bg-slate-950 hover:bg-slate-900 text-white shadow-xl transition-all whitespace-nowrap hover:scale-105"
          >
            Daftar Sekarang
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-950 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <img src="/assets/LogoSehatHarian.png" alt="Logo" className="w-6 h-6 object-contain" />
            <span className="font-bold text-slate-700 dark:text-slate-300">SehatHarian &copy; 2026</span>
            <span>&bull; Platform Tantangan Kebiasaan Hidup Sehat Individu</span>
          </div>
          <div className="flex gap-4">
            <span>Referensi Data: Kemenkes RI SKI 2023 &amp; WHO 2022</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
