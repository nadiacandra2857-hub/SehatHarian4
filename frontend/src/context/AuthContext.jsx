import React, { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_USER, ADMIN_USER, getStoredRegisteredUsers } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const token = localStorage.getItem('sehatharian_token');
    const saved = localStorage.getItem('sehatharian_user');
    const visited = localStorage.getItem('sehatharian_visited');

    // First time visitor preview: start with default user (Nadia Candra - Admin)
    if (!visited && !token) {
      localStorage.setItem('sehatharian_visited', 'true');
      localStorage.setItem('sehatharian_token', 'mock_jwt_token_nadia');
      localStorage.setItem('sehatharian_user', JSON.stringify(DEFAULT_USER));
      return DEFAULT_USER;
    }

    if (token) {
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return DEFAULT_USER;
        }
      }
      return DEFAULT_USER;
    }

    return null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const visited = localStorage.getItem('sehatharian_visited');
    const token = localStorage.getItem('sehatharian_token');
    if (!visited && !token) {
      return true;
    }
    return !!token;
  });

  useEffect(() => {
    if (currentUser && isAuthenticated) {
      localStorage.setItem('sehatharian_user', JSON.stringify(currentUser));
    } else if (!isAuthenticated) {
      localStorage.removeItem('sehatharian_user');
    }
  }, [currentUser, isAuthenticated]);

  const login = async (usernameOrEmail, password) => {
    if (!usernameOrEmail || !password) {
      throw new Error('Username/email dan password wajib diisi');
    }

    const usersList = getStoredRegisteredUsers();

    // Check for admin user login shortcut
    if (
      usernameOrEmail.toLowerCase() === 'admin' ||
      usernameOrEmail.toLowerCase() === ADMIN_USER.username.toLowerCase() ||
      usernameOrEmail.toLowerCase() === ADMIN_USER.email.toLowerCase()
    ) {
      setCurrentUser(ADMIN_USER);
      setIsAuthenticated(true);
      localStorage.setItem('sehatharian_visited', 'true');
      localStorage.setItem('sehatharian_token', 'mock_jwt_token_admin');
      localStorage.setItem('sehatharian_user', JSON.stringify(ADMIN_USER));
      return ADMIN_USER;
    }

    const found = usersList.find(
      u => (u.username.toLowerCase() === usernameOrEmail.toLowerCase() || 
            u.email.toLowerCase() === usernameOrEmail.toLowerCase())
    );

    if (!found) {
      // Check if it matches default user
      if (
        usernameOrEmail.toLowerCase() === DEFAULT_USER.username.toLowerCase() ||
        usernameOrEmail.toLowerCase() === DEFAULT_USER.email.toLowerCase() ||
        usernameOrEmail.toLowerCase() === 'nadia'
      ) {
        setCurrentUser(DEFAULT_USER);
        setIsAuthenticated(true);
        localStorage.setItem('sehatharian_visited', 'true');
        localStorage.setItem('sehatharian_token', 'mock_jwt_token_nadia');
        localStorage.setItem('sehatharian_user', JSON.stringify(DEFAULT_USER));
        return DEFAULT_USER;
      }
      throw new Error('Username/email atau password salah');
    }

    setCurrentUser(found);
    setIsAuthenticated(true);
    localStorage.setItem('sehatharian_visited', 'true');
    localStorage.setItem('sehatharian_token', 'mock_jwt_token_' + found.id);
    localStorage.setItem('sehatharian_user', JSON.stringify(found));
    return found;
  };

  const register = async ({
    username,
    email,
    password,
    confirmPassword,
    birthDate,
    activityGroup,
    age,
    weight,
    height,
    gender,
    activityLevel,
    freeTimePerDay,
    preferredLocation,
    challengeDay = 90,
    autoLogin = false
  }) => {
    if (!username || username.trim().length < 3 || username.trim().length > 20) {
      throw new Error('Username harus berukuran 3-20 karakter');
    }
    if (!email || !email.includes('@')) {
      throw new Error('Format email tidak valid');
    }
    if (!password || password.length < 8) {
      throw new Error('Password minimal 8 karakter');
    }
    if (confirmPassword && password !== confirmPassword) {
      throw new Error('Konfirmasi password tidak cocok');
    }

    const usersList = getStoredRegisteredUsers();
    // Check if username or email already exists
    const exists = usersList.some(
      u => (u.username && u.username.toLowerCase() === username.trim().toLowerCase()) ||
           (u.email && u.email.toLowerCase() === email.trim().toLowerCase())
    );
    if (exists) {
      throw new Error('Username atau Email sudah terdaftar');
    }

    // Determine age and birthDate
    let calculatedAge = age ? Number(age) : 25;
    let finalBirthDate = birthDate;
    if (birthDate) {
      const birthYear = new Date(birthDate).getFullYear();
      const currentYear = new Date().getFullYear();
      calculatedAge = currentYear - birthYear;
    } else if (age) {
      const birthYear = new Date().getFullYear() - Number(age);
      finalBirthDate = `${birthYear}-01-01`;
    } else {
      finalBirthDate = '1999-01-01';
    }
    const ageGroup = calculatedAge >= 60 ? 'lansia' : 'dewasa';

    // Activity group: indoor/outdoor maps to dalam_rumah / luar_rumah
    const finalActivityGroup = preferredLocation === 'indoor'
      ? 'dalam_rumah'
      : (activityGroup || 'luar_rumah');

    const numWeight = weight ? Number(weight) : 60;
    const numHeight = height ? Number(height) : 168;
    const bmiVal = (numWeight / Math.pow(numHeight / 100, 2)).toFixed(1);
    const recommendedWater = Math.round(numWeight * 35);

    const newUser = {
      id: 'u_' + Date.now(),
      username: username.trim(),
      email: email.trim().toLowerCase(),
      birthDate: finalBirthDate,
      age: calculatedAge,
      weight: numWeight,
      height: numHeight,
      gender: gender || 'laki-laki',
      activityLevel: activityLevel || 'moderate',
      freeTimePerDay: freeTimePerDay || '15-30m',
      preferredLocation: preferredLocation || (finalActivityGroup === 'dalam_rumah' ? 'indoor' : 'outdoor'),
      challengeDay: challengeDay ? Number(challengeDay) : 90,
      attendanceRate: 100,
      ageGroup,
      activityGroup: finalActivityGroup,
      recommendedWaterMl: recommendedWater,
      bmi: bmiVal,
      avatar: '/assets/gambar1.jpg',
      theme: 'light',
      role: 'user', // Default registered user role
      onboardingCompleted: true,
      joinedDate: new Date().toISOString().split('T')[0],
    };

    usersList.push(newUser);
    localStorage.setItem('sehatharian_registered_users', JSON.stringify(usersList));
    localStorage.setItem('sehatharian_challenge_day', (Number(newUser.challengeDay) || 90).toString());
    localStorage.setItem('sehatharian_attendance_rate', '100');

    if (autoLogin) {
      setCurrentUser(newUser);
      setIsAuthenticated(true);
      localStorage.setItem('sehatharian_visited', 'true');
      localStorage.setItem('sehatharian_token', 'mock_jwt_token_' + newUser.id);
      localStorage.setItem('sehatharian_user', JSON.stringify(newUser));
    }

    return newUser;
  };

  const updateProfile = (updates) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...updates };
      // if birthDate changed, recompute age & ageGroup
      if (updates.birthDate) {
        const birthYear = new Date(updates.birthDate).getFullYear();
        const currentYear = new Date().getFullYear();
        updated.age = currentYear - birthYear;
        updated.ageGroup = updated.age >= 60 ? 'lansia' : 'dewasa';
      } else if (updates.age) {
        updated.age = Number(updates.age);
        updated.ageGroup = updated.age >= 60 ? 'lansia' : 'dewasa';
      }

      // Recompute BMI if weight or height changed
      if (updates.weight || updates.height) {
        const w = Number(updated.weight || 60);
        const h = Number(updated.height || 168);
        updated.bmi = (w / Math.pow(h / 100, 2)).toFixed(1);
        updated.recommendedWaterMl = Math.round(w * 35);
      }

      if (updates.preferredLocation) {
        updated.activityGroup = updates.preferredLocation === 'indoor' ? 'dalam_rumah' : 'luar_rumah';
      }

      if (updates.challengeDay) {
        updated.challengeDay = Number(updates.challengeDay);
        localStorage.setItem('sehatharian_challenge_day', updated.challengeDay.toString());
      }

      return updated;
    });
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('sehatharian_token');
    localStorage.removeItem('sehatharian_user');
    localStorage.setItem('sehatharian_visited', 'true');
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated,
      login,
      register,
      updateProfile,
      logout,
      setIsAuthenticated
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
