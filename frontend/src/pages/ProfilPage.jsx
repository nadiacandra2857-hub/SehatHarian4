import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Moon, 
  Sun, 
  LogOut, 
  Camera, 
  Check, 
  AlertCircle,
  Calendar,
  Briefcase,
  Shield,
  Save
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNotification } from '../context/NotificationContext';
import LogoutConfirmModal from '../components/common/LogoutConfirmModal';

const ProfilPage = () => {
  const { currentUser, updateProfile, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  const [username, setUsername] = useState(currentUser?.username || 'Nadia Candra');
  const [birthDate, setBirthDate] = useState(currentUser?.birthDate || '1998-05-15');
  const [activityGroup, setActivityGroup] = useState(currentUser?.activityGroup || 'luar_rumah');
  const [weight, setWeight] = useState(currentUser?.weight || 60);
  const [height, setHeight] = useState(currentUser?.height || 168);
  const [gender, setGender] = useState(currentUser?.gender || 'laki-laki');
  const [activityLevel, setActivityLevel] = useState(currentUser?.activityLevel || 'moderate');
  const [freeTimePerDay, setFreeTimePerDay] = useState(currentUser?.freeTimePerDay || '15-30m');
  const [preferredLocation, setPreferredLocation] = useState(currentUser?.preferredLocation || (currentUser?.activityGroup === 'dalam_rumah' ? 'indoor' : 'outdoor'));
  const [avatarPreview, setAvatarPreview] = useState(currentUser?.avatar || '/assets/gambar1.jpg');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Live BMI helper
  const bmiVal = (Number(weight) / Math.pow(Number(height) / 100, 2)).toFixed(1);
  const recommendedWater = Math.round(Number(weight) * 35);

  // Handle avatar upload preview (max 2MB per docx)
  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setError('Ukuran file foto maksimal 2 MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setAvatarPreview(reader.result);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!username || username.trim().length < 3) {
      setError('Username minimal 3 karakter');
      return;
    }

    const finalActivityGroup = preferredLocation === 'indoor' ? 'dalam_rumah' : 'luar_rumah';

    updateProfile({
      username: username.trim(),
      birthDate,
      activityGroup: finalActivityGroup,
      weight: Number(weight),
      height: Number(height),
      gender,
      activityLevel,
      freeTimePerDay,
      preferredLocation,
      avatar: avatarPreview,
      theme,
    });

    setMessage('Profil & data penyesuaian berhasil diperbarui!');
    addNotification({
      type: 'profile',
      title: 'Profil Diperbarui',
      message: 'Perubahan profil dan filter rekomendasi berhasil disimpan.'
    });

    setTimeout(() => setMessage(''), 3000);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 select-none">
      
      {/* Header */}
      <div>
        <h1 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Pengaturan Profil
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Kelola informasi akun, preferensi tema, dan golongan rekomendasi aktivitasmu.
        </p>
      </div>

      {message && (
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Form Card */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-10 shadow-sm border border-slate-200/70 dark:border-navy-800 space-y-8">
        
        {/* Avatar Section */}
        <div className="flex flex-col sm:flex-row items-center gap-6 pb-6 border-b border-slate-100 dark:border-navy-800">
          <div className="relative group">
            <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg border-4 border-lime-400 ring-4 ring-lime-500/20">
              <img 
                src={avatarPreview} 
                alt="Foto Profil" 
                className="w-full h-full object-cover" 
              />
            </div>
            <label 
              htmlFor="avatar-upload"
              className="absolute bottom-0 right-0 p-2 rounded-full bg-slate-900 text-white hover:bg-lime-500 hover:text-slate-950 shadow-md cursor-pointer transition-colors"
              title="Ganti Foto Profil (JPG/PNG maks 2MB)"
            >
              <Camera className="w-4 h-4" />
            </label>
            <input 
              id="avatar-upload" 
              type="file" 
              accept="image/png, image/jpeg" 
              onChange={handleAvatarChange} 
              className="hidden" 
            />
          </div>

          <div className="text-center sm:text-left space-y-1">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white">
              {currentUser?.username || 'Nadia Candra'}
            </h3>
            <p className="text-xs text-slate-400">
              {currentUser?.email || 'nadia.candra@example.com'}
            </p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-lime-100 dark:bg-lime-950/60 text-lime-800 dark:text-lime-300 uppercase tracking-wider">
                {currentUser?.ageGroup === 'lansia' ? 'Kategori Lansia' : 'Kategori Dewasa'} &bull; {currentUser?.activityGroup === 'luar_rumah' ? 'Luar Rumah' : 'Dalam Rumah'}
              </span>
              {currentUser?.role === 'admin' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 uppercase tracking-wider">
                  <Shield className="w-3 h-3 text-amber-600" />
                  ADMINISTRATOR
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Special Admin Quick Access Banner */}
        {currentUser?.role === 'admin' && (
          <div className="p-4 rounded-3xl bg-gradient-to-r from-slate-900 via-navy-900 to-slate-900 text-white border border-lime-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-2xl bg-lime-400 text-slate-950 font-bold shrink-0">
                <Shield className="w-5 h-5" />
              </span>
              <div>
                <h4 className="font-gliker text-sm font-bold text-white flex items-center gap-2">
                  <span>Pusat Kendali Administrator</span>
                  <span className="text-[10px] bg-lime-400/20 text-lime-300 px-2 py-0.5 rounded-full font-sans font-semibold">4 Hak Akses</span>
                </h4>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Kelola resep menu makanan, gerakan workout, jenis kategori latihan baru, dan pantau akun pendaftar.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="px-4 py-2 rounded-2xl bg-lime-400 hover:bg-lime-300 text-slate-950 text-xs font-bold shrink-0 shadow-md transition-all active:scale-95"
            >
              Buka Admin Panel &gt;&gt;
            </button>
          </div>
        )}

        {/* Form Fields */}
        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Username */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Username Akun (Unik)
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-5 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
              />
            </div>

            {/* Email (Readonly for identification) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Alamat Email
              </label>
              <input
                type="email"
                value={currentUser?.email || ''}
                disabled
                className="w-full px-5 py-3 rounded-2xl bg-slate-100/60 dark:bg-navy-800/50 border-none text-slate-400 text-sm cursor-not-allowed"
              />
            </div>

            {/* Tanggal Lahir (Dipakai untuk menentukan Golongan Usia otomatis) */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Tanggal Lahir (Penentu Usia Dewasa/Lansia)
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
              />
            </div>

            {/* Golongan Kesibukan */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Golongan Kesibukan (Filter Rekomendasi)
              </label>
              <select
                value={activityGroup}
                onChange={(e) => setActivityGroup(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
              >
                <option value="luar_rumah">Lebih banyak beraktivitas di luar rumah</option>
                <option value="dalam_rumah">Lebih banyak beraktivitas di dalam rumah</option>
              </select>
            </div>

          </div>

          {/* ================= Bagian Penyesuaian Aplikasi & Profil Fisik ================= */}
          <div className="pt-6 border-t border-slate-100 dark:border-navy-800 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-gliker text-lg font-bold text-slate-900 dark:text-white">
                  Data Fisik & Penyesuaian Aplikasi
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Parameter yang Anda isi saat onboarding pendaftaran akun. Dapat diubah kapan saja.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/onboarding')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-lime-800 dark:text-lime-300 bg-lime-100 dark:bg-lime-950/60 hover:bg-lime-200 transition-colors self-start sm:self-auto"
              >
                <span>Buka Slide Survei Ulang</span>
                <span>&rarr;</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Jenis Kelamin */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Jenis Kelamin
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
                >
                  <option value="laki-laki">👨 Laki-laki</option>
                  <option value="perempuan">👩 Perempuan</option>
                </select>
              </div>

              {/* Berat Badan */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Berat Badan (kg)
                </label>
                <input
                  type="number"
                  min="30"
                  max="180"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
                />
              </div>

              {/* Tinggi Badan */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Tinggi Badan (cm)
                </label>
                <input
                  type="number"
                  min="100"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
                />
              </div>

              {/* Tingkat Aktivitas */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Tingkat Aktivitas Harian
                </label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
                >
                  <option value="sedentary">🛋️ Sedentari (Minim Gerak)</option>
                  <option value="light">🚶 Ringan (1–2x seminggu)</option>
                  <option value="moderate">🏃 Sedang (3–5x seminggu)</option>
                  <option value="very_active">⚡ Sangat Aktif (Setiap Hari)</option>
                </select>
              </div>

              {/* Waktu Luang per Hari */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Waktu Luang Latihan / Hari
                </label>
                <select
                  value={freeTimePerDay}
                  onChange={(e) => setFreeTimePerDay(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
                >
                  <option value="<15m">⏱️ &lt; 15 Menit</option>
                  <option value="15-30m">⏳ 15 – 30 Menit</option>
                  <option value="30-60m">🎯 30 – 60 Menit</option>
                  <option value=">60m">🌟 &gt; 60 Menit</option>
                </select>
              </div>

              {/* Preferensi Indoor / Outdoor */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Preferensi Lokasi Latihan
                </label>
                <select
                  value={preferredLocation}
                  onChange={(e) => setPreferredLocation(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none"
                >
                  <option value="indoor">🏠 Indoor (Di Dalam Rumah)</option>
                  <option value="outdoor">🌳 Outdoor (Di Luar Rumah)</option>
                </select>
              </div>

            </div>

            {/* Live Indicator Card */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-800/60 border border-slate-200/80 dark:border-navy-700 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white">Indeks BMI:</span>
                <span className="font-gliker text-sm font-black text-lime-600 dark:text-lime-400">{bmiVal}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white">Target Air Terukur:</span>
                <span className="font-gliker text-sm font-black text-blue-600 dark:text-blue-400">{recommendedWater.toLocaleString('id-ID')} ml/hari</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-800 dark:text-white">Fokus Kategori:</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  {preferredLocation === 'indoor' ? 'Didalam Rumah' : 'Diluar Rumah'} ({currentUser?.ageGroup === 'lansia' ? 'Khusus Lansia' : 'Dewasa'})
                </span>
              </div>
            </div>
          </div>

          {/* Theme Preference Option */}
          <div className="pt-4 border-t border-slate-100 dark:border-navy-800">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
              Pengaturan Tampilan Website
            </label>
            <div className="grid grid-cols-2 gap-4 max-w-sm">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`p-4 rounded-2xl border flex items-center justify-center gap-3 font-semibold text-xs transition-all ${
                  theme === 'light'
                    ? 'border-lime-500 bg-lime-50 text-slate-900 ring-2 ring-lime-500/20'
                    : 'border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Mode Terang</span>
              </button>

              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`p-4 rounded-2xl border flex items-center justify-center gap-3 font-semibold text-xs transition-all ${
                  theme === 'dark'
                    ? 'border-lime-500 bg-navy-800 text-white ring-2 ring-lime-500/20'
                    : 'border-slate-200 dark:border-navy-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Moon className="w-4 h-4 text-sky-400" />
                <span>Mode Gelap</span>
              </button>
            </div>
          </div>

          {/* Save Profile Button */}
          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3.5 rounded-full font-bold text-xs bg-lime-500 hover:bg-lime-600 text-slate-950 shadow-md shadow-lime-500/20 transition-all flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </form>

        {/* Logout Section */}
        <div className="pt-6 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Keluar dari Akun</h4>
            <p className="text-xs text-slate-400">Akhiri sesi saat ini dan kembali ke halaman Login.</p>
          </div>
          <button
            onClick={() => setShowLogoutModal(true)}
            className="px-6 py-2.5 rounded-full font-bold text-xs bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-950/60 dark:hover:bg-red-900 dark:text-red-300 transition-colors flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>

      </div>

      {/* Logout Confirmation Modal */}
      <LogoutConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />
    </div>
  );
};

export default ProfilPage;
