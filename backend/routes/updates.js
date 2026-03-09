const express = require('express');
const router  = express.Router();
const db      = require('../db');
const authMiddleware = require('../middleware/auth');

// GET /api/updates
// Returns all updates for the workspace, newest first
// Optional query params: ?project=X&status=Y&structured=true
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { project, status, structured } = req.query;
    const workspace_id = req.user.workspace_id;

    let query  = 'SELECT * FROM updates WHERE workspace_id = $1';
    const params = [workspace_id];
    let i = 2;

    if (project) {
      query += ` AND LOWER(project) = LOWER($${i++})`;
      params.push(project);
    }
    if (status) {
      query += ` AND LOWER(status) = LOWER($${i++})`;
      params.push(status);
    }
    if (structured === 'true') {
      query += ` AND is_structured = true`;
    }

    query += ' ORDER BY created_at DESC';

    const { rows } = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    console.error('Updates error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
