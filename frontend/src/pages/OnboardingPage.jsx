import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import OnboardingSurvey from '../components/onboarding/OnboardingSurvey';

const OnboardingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { register, updateProfile, currentUser, isAuthenticated } = useAuth();
  const { addNotification } = useNotification();

  // If navigated from SignUpPage with pending account data
  const accountData = location.state?.accountData || {
    username: currentUser?.username || 'Pengguna Baru',
    email: currentUser?.email || 'user@example.com',
  };

  const handleComplete = async (surveyData) => {
    try {
      if (location.state?.accountData) {
        // Complete registration + auto login
        await register({
          ...location.state.accountData,
          ...surveyData,
          autoLogin: true
        });
      } else if (isAuthenticated && currentUser) {
        // Update existing user with questionnaire data
        updateProfile({
          ...surveyData,
          onboardingCompleted: true
        });
      }

      addNotification({
        type: 'welcome',
        title: 'Selamat Datang di SehatHarian! 🎉',
        message: `Aplikasi berhasil dipersonalisasi sesuai profil fisikmu. Target minum harianmu adalah ${Math.round(surveyData.weight * 35).toLocaleString('id-ID')} ml.`
      });

      // Redirect directly to dashboard
      navigate('/dashboard', { replace: true });
    } catch (err) {
      console.error('Error completing onboarding:', err);
      // If error occurs, still redirect to login or dashboard
      navigate('/dashboard', { replace: true });
    }
  };

  const handleBackToAccount = () => {
    navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-[#f0f4f9] dark:bg-[#070d18] flex items-center justify-center p-4 sm:p-6 selection:bg-lime-500 selection:text-white">
      {/* Container Card */}
      <div className="bg-white dark:bg-navy-900 rounded-[40px] shadow-2xl border border-slate-200/80 dark:border-navy-800 max-w-4xl w-full p-6 sm:p-10 relative overflow-hidden">
        
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-lime-400/10 dark:bg-lime-400/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-emerald-400/10 dark:bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

        {/* Survey Component */}
        <OnboardingSurvey
          accountData={accountData}
          onComplete={handleComplete}
          onBackToAccount={handleBackToAccount}
        />
      </div>
    </div>
  );
};

export default OnboardingPage;