import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

const setTokenCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });
};

router.post('/signup', async (req, res) => {
  const { email, password, full_name, personas, education_level, board_or_university, class_or_year, career_goal } = req.body;

  if (!email || !password || !full_name) {
    return res.status(400).json({ error: 'Email, password, and full name are required' });
  }

  try {
    const password_hash = bcrypt.hashSync(password, 10);
    const userRes = await db.query(
      'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id',
      [email, password_hash, 'student']
    );
    const userId = userRes.rows[0].id;

    await db.query(`
      INSERT INTO profiles (user_id, full_name, personas, education_level, board_or_university, class_or_year, career_goal)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `, [
      userId,
      full_name,
      personas || [],
      education_level || null,
      board_or_university || null,
      class_or_year || null,
      career_goal || null
    ]);

    const token = jwt.sign({ id: userId, email, role: 'student' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    setTokenCookie(res, token);

    res.status(201).json({ id: userId, email, role: 'student' });
  } catch (err) {
    if (err.code === '23505') { // Unique violation in PG
      return res.status(409).json({ error: 'Email already exists' });
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const userRes = await db.query('SELECT * FROM users WHERE email = $1', [email]);
    if (userRes.rowCount === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    
    const user = userRes.rows[0];
    const isValid = bcrypt.compareSync(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    setTokenCookie(res, token);

    res.json({ id: user.id, email: user.email, role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ success: true });
});

router.get('/me', requireAuth, async (req, res) => {
  try {
    const userRes = await db.query('SELECT id, email, role, created_at FROM users WHERE id = $1', [req.user.id]);
    if (userRes.rowCount === 0) return res.status(404).json({ error: 'User not found' });
    
    const user = userRes.rows[0];

    const profileRes = await db.query('SELECT * FROM profiles WHERE user_id = $1', [user.id]);
    const profile = profileRes.rows[0] || {};

    res.json({ user, profile });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
