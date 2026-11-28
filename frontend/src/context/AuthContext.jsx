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

  const register = async ({ username, email, password, confirmPassword, birthDate, activityGroup }) => {
    if (!username || username.length < 3 || username.length > 20) {
      throw new Error('Username harus berukuran 3-20 karakter');
    }
    if (!email || !email.includes('@')) {
      throw new Error('Format email tidak valid');
    }
    if (!password || password.length < 8) {
      throw new Error('Password minimal 8 karakter');
    }
    if (password !== confirmPassword) {
      throw new Error('Konfirmasi password tidak cocok');
    }
    if (!birthDate) {
      throw new Error('Tanggal lahir wajib diisi');
    }

    // Determine age group
    const birthYear = new Date(birthDate).getFullYear();
    const currentYear = new Date().getFullYear();
    const age = currentYear - birthYear;
    const ageGroup = age >= 60 ? 'lansia' : 'dewasa';

    const newUser = {
      id: 'u_' + Date.now(),
      username,
      email,
      birthDate,
      ageGroup,
      activityGroup: activityGroup || 'luar_rumah',
      avatar: '/assets/gambar1.jpg',
      theme: 'light',
      role: 'user', // Default registered user role
      joinedDate: new Date().toISOString().split('T')[0],
    };

    const usersList = getStoredRegisteredUsers();
    usersList.push(newUser);
    localStorage.setItem('sehatharian_registered_users', JSON.stringify(usersList));

    return newUser;
  };

  const updateProfile = (updates) => {
    setCurrentUser(prev => {
      const updated = { ...prev, ...updates };
      // if birthDate changed, recompute ageGroup
      if (updates.birthDate) {
        const birthYear = new Date(updates.birthDate).getFullYear();
        const currentYear = new Date().getFullYear();
        const age = currentYear - birthYear;
        updated.ageGroup = age >= 60 ? 'lansia' : 'dewasa';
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
