import { useState, useEffect } from 'react';
import { monasteriesAPI } from '../api';
import { Link } from 'react-router-dom';

export default function Itinerary() {
  const [all, setAll]           = useState([]);
  const [plan, setPlan]         = useState(() => {
    try { return JSON.parse(localStorage.getItem('sikkim_itinerary') || '[]'); }
    catch { return []; }
  });
  const [dragIdx, setDragIdx]   = useState(null);
  const [days, setDays]         = useState(1);

  useEffect(() => {
    monasteriesAPI.getAll().then(r => setAll(r.data)).catch(() => {});
  }, []);

  useEffect(() => {
    localStorage.setItem('sikkim_itinerary', JSON.stringify(plan));
  }, [plan]);

  const addToplan = (m) => {
    if (plan.find(p => p.id === m.id)) return;
    setPlan(prev => [...prev, m]);
  };

  const removeFromPlan = (id) => setPlan(prev => prev.filter(p => p.id !== id));

  const clearPlan = () => { setPlan([]); localStorage.removeItem('sikkim_itinerary'); };

  // Drag handlers
  const onDragStart = (i) => setDragIdx(i);
  const onDragOver  = (e, i) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === i) return;
    const reordered = [...plan];
    const [moved] = reordered.splice(dragIdx, 1);
    reordered.splice(i, 0, moved);
    setPlan(reordered);
    setDragIdx(i);
  };
  const onDragEnd = () => setDragIdx(null);

  const inPlan = (id) => plan.some(p => p.id === id);

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6 pb-20">
      {/* Header */}
      <div className="mb-10">
        <p className="font-heading text-gold/50 tracking-[0.3em] text-xs uppercase mb-2">Plan Your Journey</p>
        <h1 className="font-display text-5xl text-parchment mb-2">Pilgrimage Builder</h1>
        <p className="text-parchment/40 font-body text-sm">Click monasteries to add them · Drag to reorder</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* ── Left: All Monasteries ── */}
        <div>
          <h2 className="font-heading text-parchment/60 tracking-widest text-xs uppercase mb-4">
            Choose Monasteries
          </h2>
          <div className="space-y-2">
            {all.map(m => (
              <button key={m.id} onClick={() => addToplan(m)}
                disabled={inPlan(m.id)}
                className={`w-full text-left flex items-center gap-4 p-3 rounded-xl border transition-all ${
                  inPlan(m.id)
                    ? 'border-gold/30 bg-gold/5 opacity-40 cursor-not-allowed'
                    : 'border-white/10 bg-white/5 hover:border-gold/40 hover:bg-white/10 cursor-pointer'
                }`}
              >
                <img src={m.image_url} alt={m.name}
                  className="w-12 h-12 rounded-lg object-cover shrink-0"
                  onError={e => { e.target.style.display='none'; }} />
                <div className="flex-1 min-w-0">
                  <p className="font-heading text-parchment text-sm tracking-wide truncate">{m.name}</p>
                  <p className="text-gold/50 text-xs font-body">{m.district} · {m.sect}</p>
                </div>
                <span className={`text-lg shrink-0 ${inPlan(m.id) ? 'text-gold' : 'text-parchment/20'}`}>
                  {inPlan(m.id) ? '✓' : '+'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Right: Your Itinerary ── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-parchment/60 tracking-widest text-xs uppercase">
              Your Itinerary ({plan.length} stops)
            </h2>
            {plan.length > 0 && (
              <button onClick={clearPlan}
                className="text-xs font-body text-crimson/60 hover:text-crimson transition-colors">
                Clear All
              </button>
            )}
          </div>

          {/* Days selector */}
          {plan.length > 0 && (
            <div className="glass rounded-xl p-4 mb-4 flex items-center justify-between">
              <span className="text-parchment/60 text-sm font-body">Trip Duration</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setDays(d => Math.max(1, d - 1))}
                  className="w-7 h-7 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors">−</button>
                <span className="text-parchment font-body text-sm w-16 text-center">{days} day{days > 1 ? 's' : ''}</span>
                <button onClick={() => setDays(d => Math.min(14, d + 1))}
                  className="w-7 h-7 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors">+</button>
              </div>
            </div>
          )}

          {plan.length === 0 ? (
            <div className="glass rounded-2xl p-10 text-center border-dashed">
              <p className="text-4xl mb-3">🏔️</p>
              <p className="text-parchment/30 font-body text-sm">Your itinerary is empty.</p>
              <p className="text-parchment/20 font-body text-xs mt-1">Click monasteries on the left to add them.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {plan.map((m, i) => (
                <div key={m.id}
                  draggable
                  onDragStart={() => onDragStart(i)}
                  onDragOver={(e) => onDragOver(e, i)}
                  onDragEnd={onDragEnd}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-grab active:cursor-grabbing ${
                    dragIdx === i ? 'border-gold/60 bg-gold/10 scale-[1.02]' : 'border-white/10 bg-white/5'
                  }`}
                >
                  {/* Day badge */}
                  <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center shrink-0">
                    <span className="text-gold text-xs font-heading">
                      {Math.ceil((i + 1) / Math.ceil(plan.length / days))}
                    </span>
                  </div>

                  <span className="text-parchment/30 text-xs font-body w-4 shrink-0">⠿</span>

                  <img src={m.image_url} alt={m.name}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                    onError={e => { e.target.style.display='none'; }} />

                  <div className="flex-1 min-w-0">
                    <p className="font-heading text-parchment text-sm tracking-wide truncate">{m.name}</p>
                    <p className="text-gold/40 text-xs font-body">{m.best_season && `Best: ${m.best_season}`}</p>
                  </div>

                  <Link to={`/monastery/${m.id}`}
                    className="text-parchment/20 hover:text-gold text-xs font-body transition-colors shrink-0"
                    onClick={e => e.stopPropagation()}>
                    View
                  </Link>

                  <button onClick={() => removeFromPlan(m.id)}
                    className="text-parchment/20 hover:text-crimson transition-colors text-lg shrink-0">×</button>
                </div>
              ))}

              {/* Summary */}
              <div className="glass rounded-xl p-4 mt-6 text-center">
                <p className="text-parchment/40 text-xs font-body mb-1 tracking-widest uppercase">Trip Summary</p>
                <p className="text-parchment font-body text-sm">
                  <span className="text-gold">{plan.length}</span> monasteries across{' '}
                  <span className="text-gold">{days}</span> day{days > 1 ? 's' : ''} in Sikkim
                </p>
                <p className="text-parchment/30 text-xs font-body mt-1">
                  ~{Math.ceil(plan.length / days)} monasteries per day
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
