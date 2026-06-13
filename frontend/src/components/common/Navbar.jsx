import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { to: '/',           label: 'Home' },
  { to: '/explore',    label: 'Explore' },
  { to: '/festivals',  label: 'Festivals' },
  { to: '/favourites', label: 'Saved' },
  { to: '/itinerary',  label: 'Itinerary' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate          = useNavigate();
  const [open, setOpen]   = useState(false);
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    localStorage.setItem('theme', light ? 'light' : 'dark');
  }, [light]);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🏔️</span>
          <span className="font-heading text-gold text-lg tracking-widest hidden sm:block">Sacred Sikkim</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(l => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'}
                className={({ isActive }) =>
                  `font-body text-sm tracking-wider transition-colors ${
                    isActive ? 'text-gold' : 'text-parchment/70 hover:text-parchment'
                  }`
                }>{l.label}</NavLink>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          {/* 🌙 / ☀️ Toggle */}
          <button onClick={() => setLight(l => !l)}
            className="text-lg hover:scale-110 transition-transform"
            title={light ? 'Switch to Dark' : 'Switch to Light'}>
            {light ? '🌙' : '☀️'}
          </button>

          {user ? (
            <>
              {user.role === 'admin' && (
                <Link to="/admin" className="text-xs font-body text-gold/70 hover:text-gold transition-colors tracking-wider">Admin</Link>
              )}
              <span className="text-parchment/50 text-sm font-body">{user.name}</span>
              <button onClick={handleLogout} className="text-sm font-body text-parchment/60 hover:text-crimson transition-colors">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    className="text-sm font-body text-parchment/70 hover:text-parchment transition-colors">Login</Link>
              <Link to="/register" className="text-sm font-body bg-gold/90 hover:bg-gold text-dark px-4 py-1.5 rounded-full transition-colors">Join</Link>
            </>
          )}
        </div>

        {/* Mobile: theme toggle + burger */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={() => setLight(l => !l)} className="text-lg">{light ? '🌙' : '☀️'}</button>
          <button className="text-parchment" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden glass border-t border-gold/10 px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}
              className="text-parchment/80 font-body text-sm">{l.label}</NavLink>
          ))}
          {user ? (
            <button onClick={() => { handleLogout(); setOpen(false); }}
              className="text-left text-crimson text-sm font-body">Logout</button>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="text-gold font-body text-sm">Login / Register</Link>
          )}
        </div>
      )}
    </nav>
  );
}
