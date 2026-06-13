import { FESTIVALS, MONTHS } from '../data/festivals';
import { useState } from 'react';

export default function Festivals() {
  const [activeMonth, setActiveMonth] = useState('All');

  const filtered = activeMonth === 'All'
    ? FESTIVALS
    : FESTIVALS.filter(f => f.month === activeMonth);

  const months = ['All', ...MONTHS.filter(m => FESTIVALS.some(f => f.month === m))];

  return (
    <div className="pt-24 max-w-5xl mx-auto px-6 pb-20">
      <div className="mb-10">
        <p className="font-heading text-gold/50 tracking-[0.3em] text-xs uppercase mb-2">Celebrations</p>
        <h1 className="font-display text-5xl text-parchment mb-2">Festival Calendar</h1>
        <p className="text-parchment/40 font-body text-sm">
          Sacred ceremonies, mask dances, and ancient rituals across the year
        </p>
      </div>

      {/* Month Filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {months.map(m => (
          <button key={m} onClick={() => setActiveMonth(m)}
            className={`text-xs font-body px-4 py-1.5 rounded-full border transition-colors ${
              activeMonth === m
                ? 'bg-gold text-dark border-gold'
                : 'border-gold/20 text-parchment/60 hover:border-gold/50'
            }`}>{m}</button>
        ))}
      </div>

      {/* Festival Cards */}
      <div className="space-y-4">
        {filtered.map((f, i) => (
          <div key={f.id}
            className="glass rounded-2xl p-6 flex gap-6 items-start card-hover"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="text-center shrink-0">
              <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/20 flex flex-col items-center justify-center">
                <span className="text-gold text-xs font-heading tracking-wider leading-none">{f.month.slice(0,3).toUpperCase()}</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-heading text-parchment tracking-wider text-base mb-1">{f.name}</h3>
              <p className="text-gold/60 text-xs font-body mb-2 tracking-wide">{f.monastery}</p>
              <p className="text-parchment/50 text-sm font-body leading-relaxed">{f.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
