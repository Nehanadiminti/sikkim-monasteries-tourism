import { Link } from 'react-router-dom';
import { useFavourites } from '../../context/FavouritesContext';
import { useAuth } from '../../context/AuthContext';

export default function MonasteryCard({ monastery }) {
  const { isFavourite, toggle } = useFavourites();
  const { user }                = useAuth();
  const fav                     = isFavourite(monastery.id);

  const handleFav = (e) => {
    e.preventDefault();
    if (user) toggle(monastery.id);
  };

  return (
    <Link to={`/monastery/${monastery.id}`}
      className="card-hover group block relative rounded-2xl overflow-hidden bg-white/5 border border-gold/10"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={monastery.image_url}
          alt={monastery.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=60'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />

        {/* Tags */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1">
          {(monastery.tags || []).slice(0, 1).map(tag => (
            <span key={tag} className="text-[10px] font-body bg-gold/80 text-dark px-2 py-0.5 rounded-full tracking-wide">
              {tag}
            </span>
          ))}
        </div>

        {/* Favourite button */}
        {user && (
          <button onClick={handleFav}
            className={`absolute top-3 right-3 text-xl transition-transform hover:scale-110 ${fav ? 'text-crimson' : 'text-white/50'}`}
          >
            {fav ? '♥' : '♡'}
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-heading text-parchment text-sm tracking-wider leading-tight">{monastery.name}</h3>
          {monastery.avgRating > 0 && (
            <span className="text-gold text-xs font-body shrink-0">★ {monastery.avgRating}</span>
          )}
        </div>
        <p className="text-gold/60 text-xs font-body mb-2 tracking-wide">
          {monastery.district} Sikkim · {monastery.sect}
        </p>
        <p className="text-parchment/50 text-xs font-body line-clamp-2 leading-relaxed">
          {monastery.description}
        </p>
        <div className="mt-3 flex items-center gap-3 text-parchment/30 text-xs font-body">
          <span>🏔 {monastery.altitude}</span>
          <span>📅 Est. {monastery.founded}</span>
        </div>
      </div>
    </Link>
  );
}
