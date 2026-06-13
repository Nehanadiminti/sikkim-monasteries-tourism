import { useState } from 'react';
import { useMonasteries } from '../hooks/useMonasteries';
import MonasteryForm from '../components/admin/MonasteryForm';
import { monasteriesAPI } from '../api';
import Loader from '../components/common/Loader';

export default function AdminDashboard() {
  const { monasteries, loading, refetch } = useMonasteries();
  const [editing, setEditing]             = useState(null);  // null = closed, {} = new, obj = edit
  const [deleting, setDeleting]           = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this monastery?')) return;
    setDeleting(id);
    try { await monasteriesAPI.remove(id); refetch(); }
    catch (e) { alert(e.response?.data?.message || 'Delete failed'); }
    finally { setDeleting(null); }
  };

  return (
    <div className="pt-24 max-w-6xl mx-auto px-6 pb-20">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="font-heading text-gold/50 tracking-[0.3em] text-xs uppercase mb-2">Admin</p>
          <h1 className="font-display text-4xl text-parchment">Dashboard</h1>
        </div>
        <button onClick={() => setEditing({})}
          className="bg-gold/90 hover:bg-gold text-dark font-body text-sm px-5 py-2.5 rounded-full transition-colors">
          + Add Monastery
        </button>
      </div>

      {/* Form Modal */}
      {editing !== null && (
        <div className="fixed inset-0 bg-dark/80 z-50 flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="glass rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <h2 className="font-heading text-parchment tracking-widest text-sm uppercase mb-6">
              {editing.id ? 'Edit Monastery' : 'New Monastery'}
            </h2>
            <MonasteryForm
              editing={editing.id ? editing : null}
              onSaved={() => { setEditing(null); refetch(); }}
              onCancel={() => setEditing(null)}
            />
          </div>
        </div>
      )}

      {/* Table */}
      {loading ? <Loader /> : (
        <div className="glass rounded-2xl overflow-hidden">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-gold/10 text-left">
                <th className="px-6 py-4 text-parchment/40 font-normal tracking-widest text-xs uppercase">Monastery</th>
                <th className="px-4 py-4 text-parchment/40 font-normal tracking-widest text-xs uppercase hidden sm:table-cell">District</th>
                <th className="px-4 py-4 text-parchment/40 font-normal tracking-widest text-xs uppercase hidden md:table-cell">Sect</th>
                <th className="px-4 py-4 text-parchment/40 font-normal tracking-widest text-xs uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {monasteries.map((m, i) => (
                <tr key={m.id}
                  className={`border-b border-gold/5 hover:bg-white/5 transition-colors ${i % 2 === 0 ? '' : 'bg-white/[0.02]'}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={m.image_url} alt="" className="w-10 h-10 rounded-lg object-cover"
                        onError={e => { e.target.style.display = 'none'; }} />
                      <span className="text-parchment font-body">{m.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-parchment/50 hidden sm:table-cell">{m.district}</td>
                  <td className="px-4 py-4 text-parchment/50 hidden md:table-cell">{m.sect}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-3">
                      <button onClick={() => setEditing(m)}
                        className="text-gold/60 hover:text-gold text-xs transition-colors">Edit</button>
                      <button onClick={() => handleDelete(m.id)}
                        disabled={deleting === m.id}
                        className="text-crimson/60 hover:text-crimson text-xs transition-colors disabled:opacity-40">
                        {deleting === m.id ? '...' : 'Delete'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
