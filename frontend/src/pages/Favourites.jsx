import { useEffect, useState } from 'react';
import { favouritesAPI } from '../api';
import MonasteryCard from '../components/monastery/MonasteryCard';
import Loader from '../components/common/Loader';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Favourites() {
  const { user, loading: authLoading } = useAuth();
  const [monasteries, setMonasteries]  = useState([]);
  const [loading, setLoading]          = useState(false);
  const [error, setError]              = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;

    setLoading(true);
    favouritesAPI.get()
      .then(r => {
        // backend returns monastery objects — parse JSON fields
        const parsed = r.data.map(m => ({
          ...m,
          highlights: typeof m.highlights === 'string' ? JSON.parse(m.highlights || '[]') : (m.highlights || []),
          tags:       typeof m.tags       === 'string' ? JSON.parse(m.tags       || '[]') : (m.tags       || []),
        }));
        setMonasteries(parsed);
      })
      .catch(e => {
        console.error('Favourites error:', e);
        setError(e?.response?.data?.message || e?.message || 'Failed to load');
      })
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  if (authLoading) return <Loader text="Checking auth..." />;

  if (!user) return (
    <div className="pt-24 text-center py-20">
      <p className="text-parchment/50 font-body mb-4">Please login to view saved monasteries.</p>
      <Link to="/login" className="text-gold font-body hover:underline">Login →</Link>
    </div>
  );

  if (loading) return <Loader text="Loading saved monasteries..." />;

  if (error) return (
    <div className="pt-24 text-center py-20">
      <p className="text-red-400 font-body mb-2">Error: {error}</p>
      <p className="text-parchment/30 text-sm font-body">Check browser console for details.</p>
    </div>
  );

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6 pb-20">
      <div className="mb-10">
        <p className="font-heading text-gold/50 tracking-[0.3em] text-xs uppercase mb-2">Your Collection</p>
        <h1 className="font-display text-5xl text-parchment">Saved Monasteries</h1>
      </div>

      {monasteries.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-parchment/30 font-body text-lg mb-4">No saved monasteries yet.</p>
          <Link to="/explore" className="text-gold font-body hover:underline text-sm">Explore Now →</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {monasteries.map(m => <MonasteryCard key={m.id} monastery={m} />)}
        </div>
      )}
    </div>
  );
}
