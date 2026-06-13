import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { monasteriesAPI } from '../api';
import { useAuth } from '../context/AuthContext';
import MonasteryCard from '../components/monastery/MonasteryCard';
import Loader from '../components/common/Loader';

const FLAG_COLORS = ['#E63946','#F4A261','#E9C46A','#2A9D8F','#FFFFFF'];

function PrayerFlags() {
  return (
    <div className="flex justify-center gap-1 mb-8 overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <div key={i}
          style={{ background: FLAG_COLORS[i % FLAG_COLORS.length], animationDelay: `${i * 0.15}s` }}
          className="w-5 h-7 opacity-70 prayer-flag rounded-sm"
        />
      ))}
    </div>
  );
}

function useIsLight() {
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light');
  useEffect(() => {
    const obs = new MutationObserver(() =>
      setLight(document.documentElement.classList.contains('light'))
    );
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return light;
}

export default function Home() {
  const { user }  = useAuth();
  const isLight   = useIsLight();
  const [monasteries, setMonasteries] = useState([]);
  const [loading, setLoading]         = useState(true);

  useEffect(() => {
    monasteriesAPI.getAll()
      .then(r => setMonasteries(r.data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const heroBg = isLight
    ? 'linear-gradient(to bottom, rgba(201,147,58,0.12) 0%, #FAF4E8 100%)'
    : 'linear-gradient(to bottom, rgba(123,31,46,0.3) 0%, #0E0A05 60%, #0E0A05 100%)';

  const heroText  = isLight ? '#1A1209' : '#FAF4E8';
  const heroMuted = isLight ? '#5A4A35' : 'rgba(250,244,232,0.5)';

  return (
    <div className="pt-16">
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-6"
        style={{ background: heroBg }}>

        {!isLight && (
          <div className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(ellipse at 50% 30%, rgba(201,147,58,0.08) 0%, transparent 70%)' }} />
        )}

        <div className="relative z-10 max-w-3xl animate-fadeUp">
          <PrayerFlags />
          <p className="font-heading tracking-[0.4em] text-xs uppercase mb-6" style={{ color: isLight ? '#B8791F' : 'rgba(201,147,58,0.6)' }}>
            Sikkim Tourism
          </p>
          <h1 className="font-display text-6xl sm:text-8xl leading-none mb-6" style={{ color: heroText }}>
            Sacred<br />
            <em className={isLight ? 'not-italic' : 'gold-shimmer not-italic'}
              style={isLight ? { color: '#B8791F' } : {}}>
              Monasteries
            </em>
          </h1>
          <p className="font-body text-lg leading-relaxed max-w-xl mx-auto mb-10" style={{ color: heroMuted }}>
            Journey through the ancient Himalayan monasteries of Sikkim — where silence speaks
            and every stone carries centuries of prayer.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/explore"
              className="bg-gold hover:bg-gold-light text-dark font-body font-medium px-8 py-3 rounded-full transition-all hover:scale-105">
              Begin Exploring
            </Link>
            <Link to="/festivals"
              style={{ borderColor: 'rgba(184,121,31,0.5)', color: isLight ? '#4A3A20' : heroMuted }}
              className="border hover:border-gold font-body px-8 py-3 rounded-full transition-colors">
              View Festivals
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ color: heroMuted }}>
          <span className="text-xs font-body tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-y border-gold/10 py-8" style={{ background: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(0,0,0,0.2)' }}>
        <div className="max-w-4xl mx-auto grid grid-cols-3 divide-x divide-gold/10 text-center">
          {[['200+', 'Years of History'], ['4', 'Districts'], ['12+', 'Festivals Yearly']].map(([num, label]) => (
            <div key={label} className="px-6">
              <div className="font-display text-4xl text-gold">{num}</div>
              <div className="font-body text-xs tracking-widest uppercase mt-1" style={{ color: heroMuted }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Monasteries ── */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-heading text-gold/50 tracking-[0.3em] text-xs uppercase mb-2">Discover</p>
            <h2 className="font-display text-4xl" style={{ color: heroText }}>Featured Monasteries</h2>
          </div>
          <Link to="/explore" className="text-gold/70 hover:text-gold text-sm font-body tracking-wider transition-colors">
            View All →
          </Link>
        </div>
        {loading ? <Loader /> : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {monasteries.map(m => <MonasteryCard key={m.id} monastery={m} />)}
          </div>
        )}
      </section>

      {/* ── CTA Banner ── always dark ── */}
      <section className="mx-6 mb-20 rounded-3xl overflow-hidden relative">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #4A0F1A, #0E0A05)' }} />
        <div className="relative z-10 py-16 px-10 text-center">
          <h2 className="font-display text-3xl sm:text-5xl mb-4" style={{ color: '#FAF4E8' }}>
            Plan Your Pilgrimage
          </h2>
          <p className="font-body max-w-lg mx-auto mb-8 text-sm leading-relaxed" style={{ color: 'rgba(250,244,232,0.6)' }}>
            {user
              ? 'Save your favourite monasteries, track festivals, and build your personal Sikkim itinerary.'
              : 'Create an account to save your favourite monasteries, track festivals, and build your personal Sikkim itinerary.'}
          </p>
          <Link to={user ? '/itinerary' : '/register'}
            className="inline-block bg-gold hover:bg-gold-light text-dark font-body font-medium px-8 py-3 rounded-full transition-all hover:scale-105">
            {user ? 'Build Your Itinerary' : 'Start Your Journey'}
          </Link>
        </div>
      </section>
    </div>
  );
}
