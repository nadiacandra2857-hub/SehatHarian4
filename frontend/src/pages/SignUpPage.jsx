import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignUpPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    birthDate: '1998-05-15',
    activityGroup: 'luar_rumah', // 'luar_rumah' | 'dalam_rumah'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      await register(formData);
      setSuccess('Pendaftaran berhasil! Mengalihkan ke halaman Login...');
      setTimeout(() => {
        navigate('/login', { state: { registeredUsername: formData.username } });
      }, 1500);
    } catch (err) {
      setError(err.message || 'Gagal membuat akun');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f9] dark:bg-[#070d18] flex items-center justify-center p-4 sm:p-6 selection:bg-lime-500 selection:text-white">
      {/* Outer Card matching Sign Up.png reference */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] shadow-2xl border border-slate-200/80 dark:border-navy-800 max-w-5xl w-full p-4 sm:p-8 flex flex-col md:flex-row items-stretch gap-8 relative overflow-hidden">
        
        {/* Left Side: Runner Photo in Park (gambar1.jpg) */}
        <div className="md:w-1/2 flex flex-col">
          <Link 
            to="/" 
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Landing Page</span>
          </Link>

          <div className="relative rounded-[28px] overflow-hidden flex-1 min-h-[300px] shadow-inner">
            <img 
              src="/assets/gambar1.jpg" 
              alt="Runners in park" 
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6">
              <p className="text-white text-xs font-medium drop-shadow">
                Bangun kebiasaan sehat langkah demi langkah bersama SehatHarian.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form inputs */}
        <div className="md:w-1/2 flex flex-col justify-center px-2 sm:px-6 py-4">
          <div className="mb-6">
            <h2 className="font-gliker text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              SIGN UP
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Buat akun barumu untuk memulai perjalanan hidup sehat.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Username */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Username (3–20 karakter)
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="cth. Nadia Candra"
                required
                className="w-full px-5 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="cth. nadia@example.com"
                required
                className="w-full px-5 py-3 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Create Password (min. 8 karakter)
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full px-5 py-3 pr-12 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none transition-all placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full px-5 py-3 pr-12 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none transition-all placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(p => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Tanggal Lahir (auto menentukan Dewasa/Lansia per docx) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Tanggal Lahir
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-lime-500 outline-none transition-all"
                />
              </div>

              {/* Golongan Kesibukan */}
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Golongan Aktivitas
                </label>
                <select
                  name="activityGroup"
                  value={formData.activityGroup}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-xs focus:ring-2 focus:ring-lime-500 outline-none transition-all"
                >
                  <option value="luar_rumah">Aktivitas di luar rumah</option>
                  <option value="dalam_rumah">Aktivitas di dalam rumah</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 rounded-full font-bold text-sm bg-lime-500 hover:bg-lime-600 active:scale-[0.99] text-slate-950 shadow-md shadow-lime-500/20 transition-all flex items-center justify-center"
              >
                {isLoading ? 'Memproses...' : 'Create Account'}
              </button>
            </div>
          </form>

          {/* Login Link */}
          <div className="text-center mt-5">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Sudah Memiliki Akun?{' '}
              <Link to="/login" className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                LOGIN
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SignUpPage;
