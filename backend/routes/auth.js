const express  = require('express');
const router   = express.Router();
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const db       = require('../db');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, workspace_name } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    // Create workspace
    const slug = (workspace_name || email.split('@')[0])
      .toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const wsResult = await db.query(
      `INSERT INTO workspaces (name, slug) VALUES ($1, $2)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
       RETURNING id`,
      [workspace_name || 'My Workspace', slug]
    );
    const workspace_id = wsResult.rows[0].id;

    // Hash password
    const hash = await bcrypt.hash(password, 10);

    const userResult = await db.query(
      `INSERT INTO users (workspace_id, email, password_hash, name)
       VALUES ($1, $2, $3, $4) RETURNING id, email, name, workspace_id`,
      [workspace_id, email, hash, name || '']
    );

    const user = userResult.rows[0];
    const token = jwt.sign(
      { id: user.id, workspace_id: user.workspace_id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    if (err.code === '23505') return res.status(400).json({ error: 'Email already registered' });
    console.error('Register error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    const { rows } = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = rows[0];
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user.id, workspace_id: user.workspace_id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
