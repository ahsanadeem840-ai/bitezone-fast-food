import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bitezone_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => {
    return localStorage.getItem('bitezone_token') || null;
  });
  const [loading, setLoading] = useState(false);

  // Set auth header for axios
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('bitezone_token', token);
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('bitezone_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('bitezone_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('bitezone_user');
    }
  }, [user]);

  const registerUser = async (userData) => {
    setLoading(true);
    try {
      const response = await axios.post('/api/auth/register', userData);
      setLoading(false);
      return { success: true, message: response.data.message };
    } catch (error) {
      setLoading(false);
      const msg = error.response?.data?.message || 'Registration failed. Please try again.';
      return { success: false, message: msg };
    }
  };

  const loginUser = async (credentials) => {
    setLoading(true);
    try {
      const response = await axios.post('/api/auth/login', credentials);
      const { token: newToken, user: userData, message } = response.data;
      
      setToken(newToken);
      setUser(userData);
      setLoading(false);
      return { success: true, message, user: userData };
    } catch (error) {
      setLoading(false);
      // STRICT REQUIREMENT: Wrong credentials display exact message
      const msg = error.response?.data?.message || 'Invalid email or password.';
      return { success: false, message: msg };
    }
  };

  const logoutUser = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('bitezone_token');
    localStorage.removeItem('bitezone_user');
  };

  const updateUserProfile = async (profileData) => {
    setLoading(true);
    try {
      const response = await axios.put('/api/auth/profile', profileData);
      setUser(response.data.user);
      setLoading(false);
      return { success: true, message: response.data.message };
    } catch (error) {
      setLoading(false);
      const msg = error.response?.data?.message || 'Failed to update profile.';
      return { success: false, message: msg };
    }
  };

  const updateUserPassword = async (passwordData) => {
    setLoading(true);
    try {
      const response = await axios.put('/api/auth/change-password', passwordData);
      setLoading(false);
      return { success: true, message: response.data.message };
    } catch (error) {
      setLoading(false);
      const msg = error.response?.data?.message || 'Failed to change password.';
      return { success: false, message: msg };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        registerUser,
        loginUser,
        logoutUser,
        updateUserProfile,
        updateUserPassword,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
