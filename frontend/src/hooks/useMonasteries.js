import { useState, useEffect, useCallback } from 'react';
import { monasteriesAPI } from '../api';

export function useMonasteries(filters = {}) {
  const [monasteries, setMonasteries] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState(null);

  const fetch = useCallback(() => {
    setLoading(true);
    monasteriesAPI.getAll(filters)
      .then(r => { setMonasteries(r.data); setError(null); })
      .catch(e => setError(e.response?.data?.message || 'Failed to load'))
      .finally(() => setLoading(false));
  }, [JSON.stringify(filters)]);

  useEffect(() => { fetch(); }, [fetch]);

  return { monasteries, loading, error, refetch: fetch };
}

export function useMonastery(id) {
  const [monastery, setMonastery] = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    monasteriesAPI.getOne(id)
      .then(r => { setMonastery(r.data); setError(null); })
      .catch(e => setError(e.response?.data?.message || 'Not found'))
      .finally(() => setLoading(false));
  }, [id]);

  return { monastery, loading, error };
}
