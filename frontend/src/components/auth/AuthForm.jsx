import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AuthForm({ mode = 'login' }) {
  const { login, register } = useAuth();
  const navigate             = useNavigate();
  const [form, setForm]      = useState({ name: '', email: '', password: '' });
  const [error, setError]    = useState('');
  const [loading, setLoading]= useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally { setLoading(false); }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === 'register' && (
        <div>
          <label className="text-parchment/60 text-xs font-body tracking-widest uppercase mb-1.5 block">Name</label>
          <input type="text" value={form.name} onChange={set('name')}
            placeholder="Your name" required className="input-dark" />
        </div>
      )}
      <div>
        <label className="text-parchment/60 text-xs font-body tracking-widest uppercase mb-1.5 block">Email</label>
        <input type="email" value={form.email} onChange={set('email')}
          placeholder="your@email.com" required className="input-dark" />
      </div>
      <div>
        <label className="text-parchment/60 text-xs font-body tracking-widest uppercase mb-1.5 block">Password</label>
        <input type="password" value={form.password} onChange={set('password')}
          placeholder="••••••••" required minLength={6} className="input-dark" />
      </div>

      {error && <p className="text-crimson-DEFAULT text-sm font-body">{error}</p>}

      <button type="submit" disabled={loading}
        className="w-full bg-gold/90 hover:bg-gold text-dark font-body font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50 tracking-wider">
        {loading ? '...' : mode === 'login' ? 'Enter the Sanctuary' : 'Begin Your Journey'}
      </button>

      <p className="text-center text-parchment/40 text-sm font-body">
        {mode === 'login' ? (
          <>New here? <Link to="/register" className="text-gold hover:underline">Join us</Link></>
        ) : (
          <>Already joined? <Link to="/login" className="text-gold hover:underline">Login</Link></>
        )}
      </p>
    </form>
  );
}
