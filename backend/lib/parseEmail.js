/**
 * parseEmail.js
 * Extracts structured fields from an email body.
 *
 * Structured format:
 *   PROJECT: Website Launch
 *   STATUS: In Progress
 *   OWNER: Sarah
 *   NOTES: Waiting on design approval
 *   PRIORITY: High
 */

const FIELDS = ['PROJECT', 'STATUS', 'OWNER', 'NOTES', 'PRIORITY'];

function parseEmail(body = '') {
  const result = {
    project:      null,
    status:       null,
    owner:        null,
    notes:        null,
    priority:     null,
    is_structured: false,
  };

  const lines = body.split('\n').map(l => l.trim());
  let matched = 0;

  for (const line of lines) {
    for (const field of FIELDS) {
      const prefix = `${field}:`;
      if (line.toUpperCase().startsWith(prefix)) {
        const value = line.slice(prefix.length).trim();
        result[field.toLowerCase()] = value || null;
        matched++;
      }
    }
  }

  // Treat as structured if at least PROJECT and STATUS are present
  if (result.project && result.status) {
    result.is_structured = true;
  }

  return result;
}

module.exports = { parseEmail };
