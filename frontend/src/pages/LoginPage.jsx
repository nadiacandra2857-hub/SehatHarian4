import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, ArrowLeft, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const LoginPage = () => {
  const { login } = useAuth();
  const { requestBrowserPermission } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const [usernameOrEmail, setUsernameOrEmail] = useState(
    location.state?.registeredUsername || 'Nadia Candra'
  );
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(usernameOrEmail, password);
      // Request browser notification permission upon first login per docx
      requestBrowserPermission();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Username/email atau password salah');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f4f9] dark:bg-[#070d18] flex items-center justify-center p-4 sm:p-6 selection:bg-lime-500 selection:text-white">
      {/* Outer Card matching Login.png reference */}
      <div className="bg-white dark:bg-navy-900 rounded-[36px] shadow-2xl border border-slate-200/80 dark:border-navy-800 max-w-5xl w-full p-4 sm:p-8 flex flex-col md:flex-row items-stretch gap-8 relative overflow-hidden">
        
        {/* Left Side: Runner Photo in Park */}
        <div className="md:w-1/2 flex flex-col">
          <Link 
            to="/" 
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Landing Page</span>
          </Link>

          <div className="relative rounded-[28px] overflow-hidden flex-1 min-h-[340px] shadow-inner">
            <img 
              src="/assets/gambar1.jpg" 
              alt="Runners in park" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6">
              <p className="text-white text-xs font-medium drop-shadow">
                Lanjutkan pencatatan kebiasaan sehat harianmu hari ini.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Form inputs */}
        <div className="md:w-1/2 flex flex-col justify-center px-2 sm:px-6 py-6">
          <div className="mb-8">
            <h2 className="font-gliker text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              WELCOME <br />
              <span className="text-lime-500">BACK</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Masuk dengan akunmu untuk mengakses Dashboard.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nickname / Username or Email */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Nickname / Username / Email
              </label>
              <input
                type="text"
                value={usernameOrEmail}
                onChange={(e) => {
                  setUsernameOrEmail(e.target.value);
                  setError('');
                }}
                placeholder="Username atau email"
                required
                className="w-full px-5 py-3.5 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none transition-all placeholder:text-slate-400"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  placeholder="Password akunmu"
                  required
                  className="w-full px-5 py-3.5 pr-12 rounded-2xl bg-slate-100 dark:bg-navy-800 border-none text-slate-800 dark:text-white text-sm focus:ring-2 focus:ring-lime-500 outline-none transition-all placeholder:text-slate-400"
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

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-full font-bold text-base bg-lime-500 hover:bg-lime-600 active:scale-[0.99] text-slate-950 shadow-md shadow-lime-500/20 transition-all flex items-center justify-center"
              >
                {isLoading ? 'Memeriksa...' : 'Login'}
              </button>
            </div>
          </form>

          {/* Quick Demo Credentials */}
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-navy-800">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 text-center mb-2.5">
              Akun Cepat untuk Pengujian:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setUsernameOrEmail('admin');
                  setPassword('password123');
                }}
                className="px-3 py-2 rounded-xl bg-slate-900 text-lime-400 dark:bg-lime-400 dark:text-slate-950 text-xs font-bold shadow-sm hover:opacity-90 transition-opacity"
              >
                Akun Admin
              </button>
              <button
                type="button"
                onClick={() => {
                  setUsernameOrEmail('budi.santoso@example.com');
                  setPassword('password123');
                }}
                className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-200 transition-colors"
              >
                User Biasa (Budi)
              </button>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center mt-4">
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Belum punya akun?{' '}
              <Link to="/signup" className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
                DAFTAR
              </Link>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
