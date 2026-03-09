import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getUpdates } from '../api';
import FeedItem from '../components/FeedItem';

export default function Feed() {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const navigate = useNavigate();

  const logout = () => { localStorage.removeItem('token'); navigate('/login'); };

  useEffect(() => {
    getUpdates()
      .then(({ data }) => setUpdates(data))
      .catch(err => {
        if (err.response?.status === 401) navigate('/login');
        else setError('Failed to load feed');
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logo}>Potluck</div>
        <nav style={styles.nav}>
          <Link to="/"    style={styles.navLink}>Dashboard</Link>
          <Link to="/feed" style={styles.navLink}>Feed</Link>
        </nav>
        <button onClick={logout} style={styles.logout}>Sign out</button>
      </header>

      <main style={styles.main}>
        <h1 style={styles.title}>All emails</h1>

        {loading && <p style={styles.hint}>Loading…</p>}
        {error   && <p style={styles.error}>{error}</p>}
        {!loading && updates.length === 0 && (
          <p style={styles.hint}>No emails received yet.</p>
        )}

        <div style={styles.list}>
          {updates.map(u => <FeedItem key={u.id} update={u} />)}
        </div>
      </main>
    </div>
  );
}

const styles = {
  page:    { minHeight: '100vh', background: '#f7f7f7', fontFamily: 'system-ui, sans-serif' },
  header:  { background: 'white', borderBottom: '1px solid #eee', padding: '0 32px', height: 56, display: 'flex', alignItems: 'center', gap: 24 },
  logo:    { fontWeight: 800, fontSize: 18, color: '#111', marginRight: 'auto' },
  nav:     { display: 'flex', gap: 20 },
  navLink: { fontSize: 14, color: '#555', textDecoration: 'none', fontWeight: 500 },
  logout:  { fontSize: 13, color: '#888', background: 'none', border: 'none', cursor: 'pointer' },
  main:    { maxWidth: 720, margin: '0 auto', padding: '32px 24px' },
  title:   { fontSize: 22, fontWeight: 700, color: '#111', margin: '0 0 20px' },
  list:    { display: 'flex', flexDirection: 'column', gap: 10 },
  hint:    { color: '#aaa', fontSize: 13 },
  error:   { color: '#c0392b', fontSize: 14 },
};
