import { useState, useEffect } from 'react';
import axios from 'axios';

export const useSafetyScore = () => {
  const [scoreData, setScoreData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchScore = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/safety/score`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setScoreData(response.data.data);
    } catch (error) {
      console.error('Fetch safety score failed:', error);
      
      // Fallback for Demo Mode
      if (import.meta.env.VITE_DEMO_MODE === 'true') {
        setScoreData({
          score: 88,
          factors: {
            routineDeviation: 8,
            locationRisk: 12,
            timeRisk: 5,
            recentAlerts: 0
          },
          recommendation: "Your current movement patterns are consistent with established routines. Maintain awareness."
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const analyzeBehavior = async (location) => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/safety/analyze-behavior`, {
        ...location,
        timestamp: Date.now()
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      fetchScore(); // Refresh score after analysis
    } catch (error) {
      console.error('Behavior analysis failed:', error);
    }
  };

  useEffect(() => {
    fetchScore();
  }, []);

  return { scoreData, isLoading, analyzeBehavior, refreshScore: fetchScore };
};
