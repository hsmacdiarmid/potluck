const express = require('express');
const router  = express.Router();
const db      = require('../db');
const { parseEmail } = require('../lib/parseEmail');

// POST /webhook/email
// Mailgun POSTs inbound emails here as multipart form data
router.post('/email', async (req, res) => {
  try {
    const {
      sender,
      from,
      subject  = '',
      'body-plain': bodyPlain = '',
      'stripped-text': strippedText = '',
    } = req.body;

    const senderEmail = sender || from || '';
    const senderName  = (senderEmail.match(/^(.+?)\s*</) || [])[1] || senderEmail;
    const body        = strippedText || bodyPlain;

    const parsed = parseEmail(body);

    // For now use workspace_id = 1 (single-workspace MVP)
    const workspace_id = 1;

    await db.query(
      `INSERT INTO updates
        (workspace_id, sender_name, sender_email, subject, raw_body,
         project, status, owner, notes, priority, is_structured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
      [
        workspace_id,
        senderName,
        senderEmail,
        subject,
        body,
        parsed.project,
        parsed.status,
        parsed.owner,
        parsed.notes,
        parsed.priority,
        parsed.is_structured,
      ]
    );

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Webhook error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
