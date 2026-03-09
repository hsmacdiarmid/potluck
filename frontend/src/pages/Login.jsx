import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api';

export default function Login() {
  const [mode, setMode]       = useState('login'); // 'login' | 'register'
  const [form, setForm]       = useState({ name: '', email: '', password: '', workspace_name: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const fn = mode === 'login' ? login : register;
      const { data } = await fn(form);
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Potluck</h1>
        <p style={styles.sub}>Team updates, by email.</p>

        <div style={styles.tabs}>
          {['login', 'register'].map(m => (
            <button key={m} onClick={() => setMode(m)}
              style={{ ...styles.tab, ...(mode === m ? styles.tabActive : {}) }}>
              {m === 'login' ? 'Sign in' : 'Create account'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} style={styles.form}>
          {mode === 'register' && (
            <>
              <input name="name" placeholder="Your name" value={form.name}
                onChange={handle} style={styles.input} />
              <input name="workspace_name" placeholder="Team name" value={form.workspace_name}
                onChange={handle} style={styles.input} />
            </>
          )}
          <input name="email" type="email" placeholder="Email" value={form.email}
            onChange={handle} style={styles.input} required />
          <input name="password" type="password" placeholder="Password" value={form.password}
            onChange={handle} style={styles.input} required />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Loading…' : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page:      { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f5f5f5', fontFamily: 'system-ui, sans-serif' },
  card:      { background: 'white', borderRadius: 12, padding: '40px 36px', width: '100%', maxWidth: 380, boxShadow: '0 2px 16px rgba(0,0,0,0.08)' },
  title:     { margin: '0 0 4px', fontSize: 28, fontWeight: 700, color: '#111' },
  sub:       { margin: '0 0 28px', color: '#888', fontSize: 14 },
  tabs:      { display: 'flex', gap: 8, marginBottom: 20 },
  tab:       { flex: 1, padding: '8px 0', border: '1.5px solid #e0e0e0', borderRadius: 8, background: 'white', cursor: 'pointer', fontSize: 13, color: '#555' },
  tabActive: { background: '#111', color: 'white', borderColor: '#111' },
  form:      { display: 'flex', flexDirection: 'column', gap: 12 },
  input:     { padding: '10px 12px', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: 14, outline: 'none' },
  btn:       { padding: '11px', background: '#111', color: 'white', border: 'none', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', marginTop: 4 },
  error:     { color: '#c0392b', fontSize: 13, margin: 0 },
};
