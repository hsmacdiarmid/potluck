import React from 'react';

export default function Filters({ filters, onChange, projects }) {
  const handle = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div style={styles.row}>
      <select value={filters.project || ''} onChange={e => handle('project', e.target.value)} style={styles.select}>
        <option value=''>All projects</option>
        {projects.map(p => <option key={p} value={p}>{p}</option>)}
      </select>

      <select value={filters.status || ''} onChange={e => handle('status', e.target.value)} style={styles.select}>
        <option value=''>All statuses</option>
        {['In Progress', 'Complete', 'Blocked', 'Todo'].map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select value={filters.structured || ''} onChange={e => handle('structured', e.target.value)} style={styles.select}>
        <option value=''>All updates</option>
        <option value='true'>Structured only</option>
      </select>

      {(filters.project || filters.status || filters.structured) && (
        <button onClick={() => onChange({})} style={styles.clear}>Clear</button>
      )}
    </div>
  );
}

const styles = {
  row:    { display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' },
  select: { padding: '7px 10px', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: 13, background: 'white', cursor: 'pointer', color: '#333' },
  clear:  { padding: '7px 12px', border: '1.5px solid #e0e0e0', borderRadius: 8, fontSize: 13, background: 'white', cursor: 'pointer', color: '#888' },
};
