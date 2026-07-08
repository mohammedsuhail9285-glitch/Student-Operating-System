import express from 'express';
import db from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { search, category } = req.query;
  try {
    let query = `
      SELECT c.*, 
             (SELECT COUNT(*) FROM lectures l JOIN sections s ON l.section_id = s.id WHERE s.course_id = c.id) as lecture_count
      FROM courses c 
      WHERE c.is_published = true
    `;
    const params = [];
    let paramIndex = 1;

    if (search) {
      query += ` AND c.title ILIKE $${paramIndex++}`;
      params.push(`%${search}%`);
    }
    if (category && category !== 'All') {
      query += ` AND c.category = $${paramIndex++}`;
      params.push(category);
    }
    
    query += ` ORDER BY c.created_at DESC`;

    const coursesRes = await db.query(query, params);
    res.json(coursesRes.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id', async (req, res) => {
  const token = req.cookies?.token;
  let userId = null;
  if (token) {
    try {
      const jwt = await import('jsonwebtoken');
      const decoded = jwt.default.verify(token, process.env.JWT_SECRET);
      userId = decoded.id;
    } catch (e) { /* ignore */ }
  }

  try {
    const courseRes = await db.query('SELECT * FROM courses WHERE id = $1 AND is_published = true', [req.params.id]);
    if (courseRes.rowCount === 0) return res.status(404).json({ error: 'Course not found' });
    const course = courseRes.rows[0];

    const sectionsRes = await db.query('SELECT * FROM sections WHERE course_id = $1 ORDER BY sort_order', [course.id]);
    course.sections = sectionsRes.rows;

    for (const section of course.sections) {
      const lecturesRes = await db.query('SELECT * FROM lectures WHERE section_id = $1 ORDER BY sort_order', [section.id]);
      section.lectures = lecturesRes.rows;
    }

    if (userId) {
      const enrollmentRes = await db.query('SELECT * FROM enrollments WHERE user_id = $1 AND course_id = $2', [userId, course.id]);
      course.is_enrolled = enrollmentRes.rowCount > 0;
      
      if (course.is_enrolled) {
        const progressRes = await db.query(`
          SELECT l.id, COALESCE(lp.completed, false) as completed
          FROM lectures l 
          JOIN sections s ON l.section_id = s.id 
          LEFT JOIN lecture_progress lp ON lp.lecture_id = l.id AND lp.user_id = $1
          WHERE s.course_id = $2
        `, [userId, course.id]);
        
        const progress = progressRes.rows;
        const completedCount = progress.filter(p => p.completed).length;
        course.progress_percent = progress.length > 0 ? Math.round((completedCount / progress.length) * 100) : 0;
        course.completed_lectures = progress.filter(p => p.completed).map(p => p.id);
      }
    }

    res.json(course);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/:id/enroll', requireAuth, async (req, res) => {
  try {
    const courseRes = await db.query('SELECT id FROM courses WHERE id = $1', [req.params.id]);
    if (courseRes.rowCount === 0) return res.status(404).json({ error: 'Course not found' });

    try {
      await db.query('INSERT INTO enrollments (user_id, course_id) VALUES ($1, $2)', [req.user.id, courseRes.rows[0].id]);
      res.json({ success: true });
    } catch (err) {
      if (err.code === '23505') {
        return res.status(409).json({ error: 'Already enrolled' });
      }
      throw err;
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/:id/progress', requireAuth, async (req, res) => {
  try {
    const progressRes = await db.query(`
      SELECT l.id as lecture_id, COALESCE(lp.completed, false) as completed
      FROM lectures l 
      JOIN sections s ON l.section_id = s.id 
      LEFT JOIN lecture_progress lp ON lp.lecture_id = l.id AND lp.user_id = $1
      WHERE s.course_id = $2
    `, [req.user.id, req.params.id]);
    
    res.json(progressRes.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/lectures/:lectureId/complete', requireAuth, async (req, res) => {
  try {
    await db.query(`
      INSERT INTO lecture_progress (user_id, lecture_id, completed, completed_at) 
      VALUES ($1, $2, true, CURRENT_TIMESTAMP)
      ON CONFLICT (user_id, lecture_id) DO UPDATE SET completed = true, completed_at = CURRENT_TIMESTAMP
    `, [req.user.id, req.params.lectureId]);
    
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
