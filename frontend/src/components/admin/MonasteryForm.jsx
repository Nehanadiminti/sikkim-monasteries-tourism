import { useState, useEffect } from 'react';
import { monasteriesAPI } from '../../api';
import { DISTRICTS, SECTS } from '../../data/festivals';

const empty = { name:'', district:'East', sect:'Nyingma', altitude:'', founded:'', description:'', best_season:'', image_url:'', highlights:'', tags:'' };

export default function MonasteryForm({ editing, onSaved, onCancel }) {
  const [form, setForm]   = useState(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError]   = useState('');

  useEffect(() => {
    if (editing) {
      setForm({
        ...editing,
        highlights: Array.isArray(editing.highlights) ? editing.highlights.join(', ') : '',
        tags:       Array.isArray(editing.tags)       ? editing.tags.join(', ')       : '',
      });
    } else {
      setForm(empty);
    }
  }, [editing]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true); setError('');
    const payload = {
      ...form,
      highlights: form.highlights.split(',').map(s => s.trim()).filter(Boolean),
      tags:       form.tags.split(',').map(s => s.trim()).filter(Boolean),
    };
    try {
      if (editing) {
        await monasteriesAPI.update(editing.id, payload);
      } else {
        await monasteriesAPI.create(payload);
      }
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const fields = [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'altitude', label: 'Altitude (e.g. 1680m)', type: 'text' },
    { key: 'founded', label: 'Founded (year)', type: 'text' },
    { key: 'best_season', label: 'Best Season', type: 'text' },
    { key: 'image_url', label: 'Image URL', type: 'url' },
    { key: 'highlights', label: 'Highlights (comma-separated)', type: 'text' },
    { key: 'tags', label: 'Tags (comma-separated)', type: 'text' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map(f => (
        <div key={f.key}>
          <label className="text-parchment/60 text-xs font-body tracking-widest uppercase mb-1 block">{f.label}</label>
          <input type={f.type} value={form[f.key]} onChange={set(f.key)}
            required={f.required} className="input-dark text-sm" />
        </div>
      ))}

      {/* District */}
      <div>
        <label className="text-parchment/60 text-xs font-body tracking-widest uppercase mb-1 block">District</label>
        <select value={form.district} onChange={set('district')} className="input-dark text-sm w-full">
          {DISTRICTS.filter(d => d !== 'All').map(d => <option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Sect */}
      <div>
        <label className="text-parchment/60 text-xs font-body tracking-widest uppercase mb-1 block">Sect</label>
        <select value={form.sect} onChange={set('sect')} className="input-dark text-sm w-full">
          {SECTS.filter(s => s !== 'All').map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Description */}
      <div>
        <label className="text-parchment/60 text-xs font-body tracking-widest uppercase mb-1 block">Description</label>
        <textarea rows={4} value={form.description} onChange={set('description')}
          className="input-dark text-sm resize-none" />
      </div>

      {error && <p className="text-red-400 text-xs">{error}</p>}

      <div className="flex gap-3">
        <button type="submit" disabled={saving}
          className="bg-gold/90 hover:bg-gold text-dark font-body text-sm px-6 py-2 rounded-full transition-colors disabled:opacity-50">
          {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
        </button>
        <button type="button" onClick={onCancel}
          className="text-parchment/50 hover:text-parchment text-sm font-body px-4 py-2 rounded-full border border-white/10 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
