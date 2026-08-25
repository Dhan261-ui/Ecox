import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { seedUsers } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const initAuth = async () => {
      const savedUser = localStorage.getItem('ecox_user');
      const token = localStorage.getItem('ecox_token');
      if (savedUser && token) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          localStorage.removeItem('ecox_user');
        }
      } else {
        // Default login as Alex Rivera for frictionless instant experience
        setUser(seedUsers[0]);
        localStorage.setItem('ecox_user', JSON.stringify(seedUsers[0]));
        localStorage.setItem('ecox_token', 'demo_jwt_token_alex');
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setError(null);
      const res = await api.login(email, password);
      if (res.success) {
        setUser(res.user);
        localStorage.setItem('ecox_user', JSON.stringify(res.user));
        if (res.token) localStorage.setItem('ecox_token', res.token);
        return { success: true };
      } else {
        setError(res.message || 'Login failed');
        return { success: false, message: res.message };
      }
    } catch (err) {
      setError(err.message || 'Login error');
      return { success: false, message: err.message };
    }
  };

  const register = async (userData) => {
    try {
      setError(null);
      const res = await api.register(userData);
      if (res.success) {
        setUser(res.user);
        localStorage.setItem('ecox_user', JSON.stringify(res.user));
        if (res.token) localStorage.setItem('ecox_token', res.token);
        return { success: true };
      }
      return { success: false, message: res.message };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecox_user');
    localStorage.removeItem('ecox_token');
  };

  const switchDemoUser = (userIndex = 0) => {
    const selected = seedUsers[userIndex] || seedUsers[0];
    setUser(selected);
    localStorage.setItem('ecox_user', JSON.stringify(selected));
    localStorage.setItem('ecox_token', 'demo_token_' + selected._id);
  };

  const addSustainabilityPoints = (points, co2Kg = 0) => {
    if (!user) return;
    const updated = {
      ...user,
      sustainabilityPoints: (user.sustainabilityPoints || 0) + points,
      co2SavedKg: Number(((user.co2SavedKg || 0) + co2Kg).toFixed(1)),
      itemsReused: (user.itemsReused || 0) + 1,
      treesEquivalent: Number(((user.treesEquivalent || 0) + (co2Kg / 20)).toFixed(1))
    };
    setUser(updated);
    localStorage.setItem('ecox_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      error,
      login,
      register,
      logout,
      switchDemoUser,
      addSustainabilityPoints,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
