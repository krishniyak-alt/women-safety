import { useState } from 'react';
import axios from 'axios';

export const useRouteAnalysis = () => {
  const [route, setRoute] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const getSafeRoute = async (origin, destination) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/routes/safe`, {
        origin,
        destination
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setRoute(response.data.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch safe route');
    } finally {
      setIsLoading(false);
    }
  };

  return { route, isLoading, error, getSafeRoute };
};
