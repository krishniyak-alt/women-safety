import { create } from 'zustand';
import axios from 'axios';

const useAlertStore = create((set, get) => ({
  activeAlert: null,
  alertLevel: null,
  alertHistory: [],
  autoEscalateAt: null,
  isLoading: false,

  triggerAlert: async (level, triggerType, location) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/alerts/trigger`, {
        level,
        triggerType,
        location
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      
      if (response.data.success) {
        set({ activeAlert: response.data.data, alertLevel: level, isLoading: false });
      } else {
        throw new Error(response.data.error || 'Trigger failed');
      }
    } catch (error) {
      console.error('Trigger alert failed:', error);
      
      // Fallback for Demo Mode
      if (import.meta.env.VITE_DEMO_MODE === 'true') {
        console.warn('Backend unavailable, using Demo Mode fallback alert.');
        set({ 
          activeAlert: { _id: 'demo-' + Date.now(), status: 'active', level }, 
          alertLevel: level, 
          isLoading: false 
        });
      } else {
        set({ isLoading: false });
      }
    }
  },

  escalateAlert: async (newLevel, action) => {
    const { activeAlert } = get();
    if (!activeAlert) return;

    try {
      if (!activeAlert._id.startsWith('demo-')) {
        await axios.post(`${import.meta.env.VITE_API_URL}/api/alerts/escalate/${activeAlert._id}`, {
          newLevel,
          action
        }, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
      }
      set({ alertLevel: newLevel });
    } catch (error) {
      console.error('Escalate alert failed:', error);
      // Fallback for Demo Mode
      if (import.meta.env.VITE_DEMO_MODE === 'true' || activeAlert._id.startsWith('demo-')) {
        set({ alertLevel: newLevel });
      }
    }
  },

  resolveAlert: async () => {
    const { activeAlert } = get();
    if (!activeAlert) return;

    try {
      if (!activeAlert._id.startsWith('demo-')) {
        await axios.patch(`${import.meta.env.VITE_API_URL}/api/alerts/resolve/${activeAlert._id}`, {}, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
      }
      set({ activeAlert: null, alertLevel: null });
    } catch (error) {
      console.error('Resolve alert failed:', error);
      // Fallback for Demo Mode
      if (import.meta.env.VITE_DEMO_MODE === 'true' || activeAlert._id.startsWith('demo-')) {
        set({ activeAlert: null, alertLevel: null });
      }
    }
  },

  setActiveAlert: (alert) => set({ activeAlert: alert, alertLevel: alert?.level || null }),
}));

export default useAlertStore;
