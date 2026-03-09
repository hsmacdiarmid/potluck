import React, { useState } from 'react';

export default function FeedItem({ update }) {
  const [expanded, setExpanded] = useState(false);
  const time = new Date(update.created_at).toLocaleString('en-GB', {
    day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div style={styles.item} onClick={() => setExpanded(!expanded)}>
      <div style={styles.header}>
        <div style={styles.left}>
          <span style={styles.avatar}>{(update.sender_name || update.sender_email || '?')[0].toUpperCase()}</span>
          <div>
            <div style={styles.name}>{update.sender_name || update.sender_email}</div>
            <div style={styles.subject}>{update.subject || '(no subject)'}</div>
          </div>
        </div>
        <span style={styles.time}>{time}</span>
      </div>
      {expanded && (
        <div style={styles.body}>{update.raw_body || '(empty)'}</div>
      )}
    </div>
  );
}

const styles = {
  item:    { background: 'white', border: '1.5px solid #e8e8e8', borderRadius: 10, padding: '12px 16px', cursor: 'pointer', transition: 'border-color 0.15s' },
  header:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  left:    { display: 'flex', alignItems: 'center', gap: 10 },
  avatar:  { width: 32, height: 32, borderRadius: '50%', background: '#111', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, flexShrink: 0 },
  name:    { fontSize: 13, fontWeight: 600, color: '#111' },
  subject: { fontSize: 12, color: '#888', marginTop: 1 },
  time:    { fontSize: 12, color: '#aaa', flexShrink: 0 },
  body:    { marginTop: 12, fontSize: 13, color: '#444', lineHeight: 1.6, whiteSpace: 'pre-wrap', borderTop: '1px solid #f0f0f0', paddingTop: 12 },
};
