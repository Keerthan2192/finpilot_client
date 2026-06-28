import { useState, useCallback } from 'react';
import api from '../services/api';

export function useApi(endpoint) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetch = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(endpoint, { params });
      setData(res.data);
      return res.data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const mutate = useCallback(async (method, url, body) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api({ method, url: url || endpoint, data: body });
      return res.data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  return { data, loading, error, fetch, mutate };
}
