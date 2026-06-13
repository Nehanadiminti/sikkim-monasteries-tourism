import { useState } from 'react';
import { useMonasteries } from '../hooks/useMonasteries';
import MonasteryCard from '../components/monastery/MonasteryCard';
import FilterBar from '../components/monastery/FilterBar';
import Loader from '../components/common/Loader';

export default function Explore() {
  const [filters, setFilters] = useState({});
  const { monasteries, loading, error } = useMonasteries(filters);

  return (
    <div className="pt-24 max-w-7xl mx-auto px-6 pb-20">
      {/* Header */}
      <div className="mb-10">
        <p className="font-heading text-gold/50 tracking-[0.3em] text-xs uppercase mb-2">All Monasteries</p>
        <h1 className="font-display text-5xl text-parchment mb-2">Explore Sikkim</h1>
        <p className="text-parchment/40 font-body text-sm">
          {monasteries.length} sacred site{monasteries.length !== 1 ? 's' : ''} across the Himalayan state
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <FilterBar filters={filters} onChange={setFilters} />
      </div>

      {/* Grid */}
      {loading ? <Loader /> : error ? (
        <p className="text-red-400 font-body">{error}</p>
      ) : monasteries.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-parchment/30 font-body text-lg">No monasteries found.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {monasteries.map(m => <MonasteryCard key={m.id} monastery={m} />)}
        </div>
      )}
    </div>
  );
}
