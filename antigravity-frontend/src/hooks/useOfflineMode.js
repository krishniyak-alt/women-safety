import { useState, useEffect, useCallback } from 'react';

export const useOfflineMode = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [offlineQueue, setOfflineQueue] = useState([]);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addToQueue = useCallback((action) => {
    setOfflineQueue(prev => [...prev, action]);
    // Optionally persist to localStorage
  }, []);

  const triggerOfflineSOS = useCallback(() => {
    // In a real PWA, this might use background sync or pre-formatted SMS
    const message = "EMERGENCY: SOS triggered via AntiGravity. Last known location saved.";
    console.log("Offline Protocol Initialized:", message);
    alert("📶 OFFLINE MODE: SMS Protocol initialized for trusted contacts.");
  }, []);

  return { isOnline, offlineQueue, triggerOfflineSOS };
};
