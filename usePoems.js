import { useEffect, useState } from 'react';
import { getPoems } from '../services/poemService';

export default function usePoems() {
  const [poems, setPoems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPoems = async () => {
      try {
        const data = await getPoems();
        setPoems(data.poems || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load poems');
      } finally {
        setLoading(false);
      }
    };

    fetchPoems();
  }, []);

  return { poems, setPoems, loading, error };
}