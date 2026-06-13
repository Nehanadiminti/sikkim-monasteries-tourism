import { DISTRICTS, SECTS } from '../../data/festivals';

export default function FilterBar({ filters, onChange }) {
  const set = (key, val) => onChange({ ...filters, [key]: val === 'All' ? '' : val });

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Search */}
      <input
        type="text"
        placeholder="Search monasteries..."
        value={filters.search || ''}
        onChange={e => onChange({ ...filters, search: e.target.value })}
        className="input-dark text-sm max-w-xs"
      />

      {/* District */}
      <select
        value={filters.district || 'All'}
        onChange={e => set('district', e.target.value)}
        className="input-dark text-sm w-auto"
      >
        {DISTRICTS.map(d => <option key={d} value={d}>{d === 'All' ? 'All Districts' : d + ' Sikkim'}</option>)}
      </select>

      {/* Sect */}
      <select
        value={filters.sect || 'All'}
        onChange={e => set('sect', e.target.value)}
        className="input-dark text-sm w-auto"
      >
        {SECTS.map(s => <option key={s} value={s}>{s === 'All' ? 'All Sects' : s}</option>)}
      </select>
    </div>
  );
}
