import express from 'express';
import db from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/admin.js';

const router = express.Router();
router.use(requireAuth, requireAdmin);

router.get('/stats', async (req, res) => {
  try {
    const usersRes = await db.query('SELECT COUNT(*) as count FROM users');
    const coursesRes = await db.query('SELECT COUNT(*) as count FROM courses');
    const enrollmentsRes = await db.query('SELECT COUNT(*) as count FROM enrollments');
    
    res.json({ 
      totalUsers: parseInt(usersRes.rows[0].count, 10), 
      totalCourses: parseInt(coursesRes.rows[0].count, 10), 
      totalEnrollments: parseInt(enrollmentsRes.rows[0].count, 10) 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/courses', async (req, res) => {
  try {
    const coursesRes = await db.query(`
      SELECT c.*, 
             (SELECT COUNT(*) FROM lectures l JOIN sections s ON l.section_id = s.id WHERE s.course_id = c.id) as lecture_count
      FROM courses c 
      ORDER BY c.created_at DESC
    `);
    res.json(coursesRes.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/courses', async (req, res) => {
  const { title, description, category, thumbnail_url, instructor_name, difficulty, is_published } = req.body;
  try {
    const insertRes = await db.query(`
      INSERT INTO courses (title, description, category, thumbnail_url, instructor_name, difficulty, is_published)
      VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id
    `, [title, description || null, category || null, thumbnail_url || null, instructor_name || null, difficulty || 'beginner', !!is_published]);
    res.status(201).json({ id: insertRes.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/courses/:id', async (req, res) => {
  const { title, description, category, thumbnail_url, instructor_name, difficulty, is_published } = req.body;
  try {
    await db.query(`
      UPDATE courses 
      SET title = $1, description = $2, category = $3, thumbnail_url = $4, instructor_name = $5, difficulty = $6, is_published = $7
      WHERE id = $8
    `, [title, description || null, category || null, thumbnail_url || null, instructor_name || null, difficulty || 'beginner', !!is_published, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/courses/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM courses WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/courses/:courseId/sections', async (req, res) => {
  const { title, sort_order } = req.body;
  try {
    const insertRes = await db.query('INSERT INTO sections (course_id, title, sort_order) VALUES ($1, $2, $3) RETURNING id', [req.params.courseId, title, sort_order || 0]);
    res.status(201).json({ id: insertRes.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/sections/:id', async (req, res) => {
  const { title, sort_order } = req.body;
  try {
    await db.query('UPDATE sections SET title = $1, sort_order = $2 WHERE id = $3', [title, sort_order || 0, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/sections/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM sections WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/sections/:sectionId/lectures', async (req, res) => {
  const { title, type, content, duration_minutes, sort_order } = req.body;
  try {
    const insertRes = await db.query(
      'INSERT INTO lectures (section_id, title, type, content, duration_minutes, sort_order) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
      [req.params.sectionId, title, type || 'video', content || null, duration_minutes || null, sort_order || 0]
    );
    res.status(201).json({ id: insertRes.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/lectures/:id', async (req, res) => {
  const { title, type, content, duration_minutes, sort_order } = req.body;
  try {
    await db.query(
      'UPDATE lectures SET title = $1, type = $2, content = $3, duration_minutes = $4, sort_order = $5 WHERE id = $6',
      [title, type || 'video', content || null, duration_minutes || null, sort_order || 0, req.params.id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/lectures/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM lectures WHERE id = $1', [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/courses/:id/publish', async (req, res) => {
  const { is_published } = req.body;
  try {
    await db.query('UPDATE courses SET is_published = $1 WHERE id = $2', [!!is_published, req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
