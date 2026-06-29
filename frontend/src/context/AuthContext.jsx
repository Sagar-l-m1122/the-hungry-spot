import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api.js';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check login status on mount
  useEffect(() => {
    const savedAdmin = localStorage.getItem('ths_admin_info');
    if (savedAdmin) {
      try {
        setAdmin(JSON.parse(savedAdmin));
      } catch (e) {
        localStorage.removeItem('ths_admin_info');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      const data = await authAPI.login(username, password);
      setAdmin(data);
      localStorage.setItem('ths_admin_info', JSON.stringify(data));
      setLoading(false);
      return true;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const register = async (username, password) => {
    setLoading(true);
    try {
      const data = await authAPI.register(username, password);
      setAdmin(data);
      localStorage.setItem('ths_admin_info', JSON.stringify(data));
      setLoading(false);
      return true;
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = () => {
    setAdmin(null);
    localStorage.removeItem('ths_admin_info');
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        login,
        register,
        logout,
        isAuthenticated: !!admin,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
