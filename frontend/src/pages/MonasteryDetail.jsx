import { useParams } from 'react-router-dom';
import { useMonastery } from '../hooks/useMonasteries';
import ReviewSection from '../components/monastery/ReviewSection';
import Loader from '../components/common/Loader';
import { useFavourites } from '../context/FavouritesContext';
import { useAuth } from '../context/AuthContext';
import { monasteriesAPI } from '../api';
import { useState, useEffect } from 'react';

export default function MonasteryDetail() {
  const { id }                      = useParams();
  const { monastery, loading, error } = useMonastery(id);
  const { isFavourite, toggle }     = useFavourites();
  const { user }                    = useAuth();
  const [reviews, setReviews]       = useState([]);

  useEffect(() => {
    if (monastery) setReviews(monastery.reviews || []);
  }, [monastery]);

  const reloadReviews = () => {
    monasteriesAPI.getOne(id).then(r => setReviews(r.data.reviews || []));
  };

  if (loading) return <Loader text="Loading monastery..." />;
  if (error)   return <div className="pt-24 text-center text-red-400 font-body">{error}</div>;
  if (!monastery) return null;

  const fav = isFavourite(monastery.id);

  return (
    <div className="pt-16">
      {/* Hero Image */}
      <div className="relative h-[50vh] overflow-hidden">
        <img src={monastery.image_url} alt={monastery.name}
          className="w-full h-full object-cover"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'; }} />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
        <div className="absolute bottom-8 left-6 right-6 max-w-4xl mx-auto">
          <p className="font-heading text-gold/70 tracking-widest text-xs uppercase mb-2">
            {monastery.district} Sikkim · {monastery.sect}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-parchment">{monastery.name}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Quick stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            ['🏔', 'Altitude', monastery.altitude],
            ['📅', 'Founded', monastery.founded],
            ['🌤', 'Best Season', monastery.best_season],
            ['★', 'Rating', monastery.avgRating ? `${monastery.avgRating} / 5` : 'No reviews'],
          ].map(([icon, label, value]) => (
            <div key={label} className="glass rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-parchment/40 text-xs font-body tracking-widest uppercase">{label}</div>
              <div className="text-parchment text-sm font-body mt-0.5">{value || '—'}</div>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mb-10">
          <h2 className="font-heading text-gold/80 tracking-widest text-xs uppercase mb-4">About</h2>
          <p className="font-body text-parchment/70 leading-relaxed text-base">{monastery.description}</p>
        </div>

        {/* Highlights */}
        {monastery.highlights?.length > 0 && (
          <div className="mb-10">
            <h2 className="font-heading text-gold/80 tracking-widest text-xs uppercase mb-4">Highlights</h2>
            <div className="flex flex-wrap gap-2">
              {monastery.highlights.map(h => (
                <span key={h} className="text-sm font-body border border-gold/20 text-parchment/70 px-3 py-1 rounded-full">
                  ✦ {h}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tags + Save */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-12 pb-10 border-b border-gold/10">
          <div className="flex flex-wrap gap-2">
            {(monastery.tags || []).map(t => (
              <span key={t} className="text-xs font-body bg-gold/10 text-gold px-3 py-1 rounded-full">{t}</span>
            ))}
          </div>
          {user && (
            <button onClick={() => toggle(monastery.id)}
              className={`flex items-center gap-2 text-sm font-body px-4 py-2 rounded-full border transition-colors ${
                fav ? 'border-crimson text-crimson' : 'border-gold/30 text-parchment/60 hover:border-gold hover:text-gold'
              }`}>
              {fav ? '♥ Saved' : '♡ Save'}
            </button>
          )}
        </div>

        {/* Reviews */}
        <ReviewSection monasteryId={id} reviews={reviews} onReviewAdded={reloadReviews} />
      </div>
    </div>
  );
}
