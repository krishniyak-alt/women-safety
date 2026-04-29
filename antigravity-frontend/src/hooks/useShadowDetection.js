import { useState, useEffect } from 'react';
import axios from 'axios';

export const useShadowDetection = (locationHistory) => {
  const [isBeingFollowed, setIsBeingFollowed] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeShadow = async () => {
    if (locationHistory.length < 10) return;
    
    setIsAnalyzing(true);
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/safety/detect-shadow`, {
        locationHistory
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      
      const { followingDetected, confidence: conf } = response.data.data;
      setIsBeingFollowed(followingDetected);
      setConfidence(conf);
    } catch (err) {
      console.error('Shadow detection failed:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(analyzeShadow, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [locationHistory]);

  return { isBeingFollowed, confidence, isAnalyzing, analyzeShadow };
};
