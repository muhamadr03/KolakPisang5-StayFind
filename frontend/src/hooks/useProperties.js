import { useState, useEffect } from 'react';
import api from '../lib/axios';

export const useProperties = (filters = {}, limit = null) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        // Construct query params
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
          if (value) params.append(key, value);
        });
        
        let endpoint = '/properties';
        if (filters.featured) {
          endpoint = '/properties/featured';
        }

        const response = await api.get(`${endpoint}?${params.toString()}`);
        setData(response.data);
      } catch (err) {
        setError(err.message || 'Failed to fetch properties');
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [JSON.stringify(filters)]); // Re-fetch when filters change

  return { data, loading, error };
};
