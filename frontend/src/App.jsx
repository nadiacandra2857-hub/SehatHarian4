import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/SignUpPage';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import WorkoutPage from './pages/WorkoutPage';
import ResepSehatPage from './pages/ResepSehatPage';
import JadwalTidurPage from './pages/JadwalTidurPage';
import TargetMinumPage from './pages/TargetMinumPage';
import ProfilPage from './pages/ProfilPage';
import AdminPage from './pages/AdminPage';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import AdminRoute from './components/layout/AdminRoute';

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />

      {/* Authenticated Pages wrapped in ProtectedRoute & AppLayout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/workout" element={<WorkoutPage />} />
          <Route path="/resep-sehat" element={<ResepSehatPage />} />
          <Route path="/jadwal-tidur" element={<JadwalTidurPage />} />
          <Route path="/target-minum" element={<TargetMinumPage />} />
          <Route path="/profil" element={<ProfilPage />} />
          
          {/* Admin Protected Route */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminPage />} />
          </Route>
        </Route>
      </Route>

      {/* Fallback to Landing */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
