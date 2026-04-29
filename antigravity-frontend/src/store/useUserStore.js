import { create } from 'zustand';
import axios from 'axios';

const useUserStore = create((set) => {
  const storedUser = localStorage.getItem('user');
  let user = null;
  try {
    user = (storedUser && storedUser !== 'undefined') ? JSON.parse(storedUser) : null;
  } catch (e) {
    console.error("Failed to parse user from localStorage", e);
  }

  return {
    user,
    token: localStorage.getItem('token') || null,
    isAuthenticated: !!localStorage.getItem('token'),
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`, { email, password });
      const { user, token } = response.data;
      
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);
      
      set({ user, token, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.error || 'Login failed', isLoading: false });
    }
  },

  register: async (userData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, userData);
      const { user, token } = response.data;
      
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);
      
      set({ user, token, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ error: error.response?.data?.error || 'Registration failed', isLoading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null, isAuthenticated: false });
  },

  demoLogin: () => {
    const mockUser = { _id: 'demo-user', name: 'Elite Guardian', email: 'demo@antigravity.ia' };
    const mockToken = 'demo-token-' + Date.now();
    localStorage.setItem('user', JSON.stringify(mockUser));
    localStorage.setItem('token', mockToken);
    set({ user: mockUser, token: mockToken, isAuthenticated: true });
  }
}
});

export default useUserStore;
