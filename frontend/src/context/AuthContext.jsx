import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('stayza_token');
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            setUser(res.data.data);
          }
        } catch (error) {
          console.error('Session expired or invalid token:', error);
          localStorage.removeItem('stayza_token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    if (res.data.success) {
      const userData = res.data.data;
      localStorage.setItem('stayza_token', userData.token);
      setUser(userData);
      return userData;
    }
    throw new Error(res.data.message || 'Login failed');
  };

  const register = async (name, email, password, role, phone) => {
    const res = await api.post('/auth/register', { name, email, password, role, phone });
    if (res.data.success) {
      const userData = res.data.data;
      localStorage.setItem('stayza_token', userData.token);
      setUser(userData);
      return userData;
    }
    throw new Error(res.data.message || 'Registration failed');
  };

  const logout = () => {
    localStorage.removeItem('stayza_token');
    setUser(null);
  };

  const toggleBookmark = async (listingId) => {
    if (!user) return false;
    try {
      const res = await api.post('/users/saved', { listingId });
      if (res.data.success) {
        setUser(prev => ({
          ...prev,
          savedProperties: res.data.data
        }));
        return res.data.isSaved;
      }
    } catch (err) {
      console.error('Error toggling bookmark:', err);
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, toggleBookmark }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
