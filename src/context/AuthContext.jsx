import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USERS } from '../data/mockBooks';
import { authService } from '../services/api';
import LoadingScreen from '../components/LoadingScreen';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('booksphere_user') || localStorage.getItem('archivalia_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0]; // Default logged-in as Alex Mercer (User)
  });

  const [token, setToken] = useState(() => localStorage.getItem('booksphere_token') || localStorage.getItem('archivalia_token') || 'mock-token-123');

  // Loading Screen State
  const [loadingConfig, setLoadingConfig] = useState({
    isVisible: false,
    title: 'Authenticating...',
    subtitle: 'Preparing BookSphere digital library portal',
    variant: 'default',
    duration: 1600,
    onComplete: null
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('booksphere_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('booksphere_user');
      localStorage.removeItem('archivalia_user');
    }
  }, [user]);

  const showLoading = ({ title, subtitle, variant = 'default', duration = 1600, onComplete }) => {
    setLoadingConfig({
      isVisible: true,
      title: title || 'Authenticating...',
      subtitle: subtitle || 'Initializing session credentials',
      variant,
      duration,
      onComplete
    });
  };

  const handleLoadingComplete = () => {
    const cb = loadingConfig.onComplete;
    setLoadingConfig(prev => ({ ...prev, isVisible: false }));
    if (cb) cb();
  };

  const login = async (username, password, forceRole = null) => {
    try {
      const res = await authService.login({ username, password });
      if (res && res.user && res.token) {
        setUser(res.user);
        setToken(res.token);
        localStorage.setItem('campus_token', res.token);
        localStorage.setItem('booksphere_token', res.token);
        return res.user;
      }
    } catch (err) {
      console.warn("Live API login failed:", err.message);
      throw err;
    }

    // Fallback sync logic
    let matchedUser;
    if (forceRole === 'ADMIN' || username.toLowerCase() === 'neeraj' || username.toLowerCase().includes('admin')) {
      matchedUser = {
        id: 'neeraj',
        name: 'Neeraj (Admin)',
        username: 'neeraj',
        role: 'ADMIN',
        email: 'vasaneerajkumarreddy@gmail.com'
      };
    } else {
      matchedUser = {
        id: username || 'shanth',
        name: username === 'shanth' ? 'Shanth' : (username || 'Standard User'),
        username: username || 'shanth',
        role: 'USER',
        email: `${username || 'shanth'}@campus.edu`
      };
    }

    const mockTok = `mock-token-${Date.now()}`;
    setUser(matchedUser);
    setToken(mockTok);
    localStorage.setItem('booksphere_token', mockTok);
    return matchedUser;
  };

  const switchRole = (role, onDone) => {
    showLoading({
      title: role === 'ADMIN' ? 'Switching to Admin Portal' : 'Switching to Reader Mode',
      subtitle: 'Updating session privileges and views...',
      variant: role === 'ADMIN' ? 'admin' : 'default',
      duration: 1400,
      onComplete: () => {
        if (role === 'ADMIN') {
          login('neeraj', 'vasa123', 'ADMIN');
        } else {
          login('shanth', 'shanth123', 'USER');
        }
        if (onDone) onDone();
      }
    });
  };

  const logout = (onDone) => {
    showLoading({
      title: 'Signing Out...',
      subtitle: 'Securing active library session...',
      duration: 1000,
      onComplete: () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('booksphere_user');
        localStorage.removeItem('booksphere_token');
        localStorage.removeItem('archivalia_user');
        localStorage.removeItem('archivalia_token');
        if (onDone) onDone();
      }
    });
  };

  const register = (data) => {
    const newUser = {
      id: `u-${Date.now()}`,
      name: data.fullName || data.username,
      email: data.email,
      username: data.username,
      role: 'USER',
      membershipDate: new Date().toISOString().split('T')[0],
      activeBorrows: 0,
      totalFines: 0,
      status: 'ACTIVE'
    };
    setUser(newUser);
    setToken(`mock-token-${Date.now()}`);
    return newUser;
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      login,
      logout,
      register,
      switchRole,
      showLoading,
      isAdmin: user?.role === 'ADMIN'
    }}>
      {children}
      <LoadingScreen
        isVisible={loadingConfig.isVisible}
        title={loadingConfig.title}
        subtitle={loadingConfig.subtitle}
        variant={loadingConfig.variant}
        duration={loadingConfig.duration}
        onComplete={handleLoadingComplete}
      />
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

