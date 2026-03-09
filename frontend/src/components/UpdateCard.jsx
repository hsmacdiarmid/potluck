import React from 'react';

const STATUS_COLORS = {
  'in progress': { bg: '#fff8e1', text: '#f59e0b' },
  'complete':    { bg: '#e8f5e9', text: '#22c55e' },
  'blocked':     { bg: '#fdecea', text: '#ef4444' },
  'todo':        { bg: '#f0f0f0', text: '#666'    },
};

const PRIORITY_COLORS = {
  'high':   { bg: '#fdecea', text: '#ef4444' },
  'medium': { bg: '#fff8e1', text: '#f59e0b' },
  'low':    { bg: '#e8f5e9', text: '#22c55e' },
};

function Badge({ label, colorMap }) {
  const key = (label || '').toLowerCase();
  const colors = colorMap[key] || { bg: '#f0f0f0', text: '#666' };
  return (
    <span style={{ ...styles.badge, background: colors.bg, color: colors.text }}>
      {label}
    </span>
  );
}

export default function UpdateCard({ update }) {
  const time = new Date(update.created_at).toLocaleString('en-GB', {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.project}>{update.project || 'General'}</span>
        <span style={styles.time}>{time}</span>
      </div>

      <div style={styles.badges}>
        {update.status   && <Badge label={update.status}   colorMap={STATUS_COLORS} />}
        {update.priority && <Badge label={update.priority} colorMap={PRIORITY_COLORS} />}
      </div>

      {update.owner && (
        <div style={styles.row}>
          <span style={styles.label}>Owner</span>
          <span>{update.owner}</span>
        </div>
      )}
      {update.notes && (
        <div style={styles.row}>
          <span style={styles.label}>Notes</span>
          <span>{update.notes}</span>
        </div>
      )}

      <div style={styles.footer}>
        <span style={styles.sender}>{update.sender_name || update.sender_email}</span>
      </div>
    </div>
  );
}

const styles = {
  card:    { background: 'white', border: '1.5px solid #e8e8e8', borderRadius: 10, padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 8 },
  header:  { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' },
  project: { fontWeight: 700, fontSize: 15, color: '#111' },
  time:    { fontSize: 12, color: '#aaa', flexShrink: 0, marginLeft: 12 },
  badges:  { display: 'flex', gap: 6, flexWrap: 'wrap' },
  badge:   { fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20 },
  row:     { fontSize: 13, color: '#444', display: 'flex', gap: 8 },
  label:   { fontWeight: 600, color: '#888', minWidth: 44 },
  footer:  { marginTop: 2, fontSize: 12, color: '#bbb' },
  sender:  {},
};
