import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getUpdates } from '../api';
import UpdateCard from '../components/UpdateCard';
import Filters    from '../components/Filters';

export default function Dashboard() {
  const [updates, setUpdates]   = useState([]);
  const [filters, setFilters]   = useState({});
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const navigate = useNavigate();

  const logout = () => { localStorage.removeItem('token'); navigate('/login'); };

  const projects = [...new Set(updates.map(u => u.project).filter(Boolean))];

  useEffect(() => {
    setLoading(true);
    getUpdates({ ...filters, structured: 'true' })
      .then(({ data }) => setUpdates(data))
      .catch(err => {
        if (err.response?.status === 401) navigate('/login');
        else setError('Failed to load updates');
      })
      .finally(() => setLoading(false));
  }, [filters, navigate]);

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
        <div style={styles.topRow}>
          <h1 style={styles.title}>Project updates</h1>
          <Filters filters={filters} onChange={setFilters} projects={projects} />
        </div>

        {loading && <p style={styles.hint}>Loading…</p>}
        {error   && <p style={styles.error}>{error}</p>}
        {!loading && updates.length === 0 && (
          <div style={styles.empty}>
            <p>No structured updates yet.</p>
            <p style={styles.hint}>Send an email with PROJECT:, STATUS:, OWNER:, NOTES: and PRIORITY: fields to get started.</p>
          </div>
        )}

        <div style={styles.grid}>
          {updates.map(u => <UpdateCard key={u.id} update={u} />)}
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
  main:    { maxWidth: 1000, margin: '0 auto', padding: '32px 24px' },
  topRow:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 24 },
  title:   { fontSize: 22, fontWeight: 700, color: '#111', margin: 0 },
  grid:    { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 },
  empty:   { textAlign: 'center', padding: '60px 0', color: '#888' },
  hint:    { color: '#aaa', fontSize: 13 },
  error:   { color: '#c0392b', fontSize: 14 },
};
