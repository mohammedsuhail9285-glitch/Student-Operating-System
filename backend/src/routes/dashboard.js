import express from 'express';
import db from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.use(requireAuth);

router.get('/', async (req, res) => {
  try {
    const profileRes = await db.query('SELECT personas FROM profiles WHERE user_id = $1', [req.user.id]);
    const personas = profileRes.rows[0] ? profileRes.rows[0].personas || [] : [];

    const cards = [];
    if (personas.includes('school')) {
      cards.push({ title: 'Find My Video', description: 'Search textbook question videos', link: '/coming-soon', icon: 'Video', color: 'supernova' });
    }
    if (personas.includes('college')) {
      cards.push({ title: 'Study Materials', description: 'Notes & papers for your semester', link: '/coming-soon', icon: 'BookOpen', color: 'nebula' });
    }
    if (personas.includes('jobseeker')) {
      cards.push({ title: 'Analyze My Resume', description: 'AI-powered resume review', link: '/coming-soon', icon: 'FileText', color: 'stardust' });
    }
    if (personas.includes('learner')) {
      cards.push({ title: 'Learning Paths', description: 'Structured skill-building roadmaps', link: '/coming-soon', icon: 'Map', color: 'green' });
    }
    
    // Always include Browse Courses
    cards.push({ title: 'Browse Courses', description: 'Explore our course catalog', link: '/courses', icon: 'GraduationCap', color: 'supernova' });

    const enrolledCoursesRes = await db.query(`
      SELECT c.id, c.title, c.thumbnail_url
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      WHERE e.user_id = $1
    `, [req.user.id]);

    const enrolledCourses = [];
    for (const course of enrolledCoursesRes.rows) {
      const progressInfoRes = await db.query(`
        SELECT COUNT(*) as total,
               SUM(CASE WHEN COALESCE(lp.completed, false) = true THEN 1 ELSE 0 END) as completed
        FROM lectures l
        JOIN sections s ON l.section_id = s.id
        LEFT JOIN lecture_progress lp ON lp.lecture_id = l.id AND lp.user_id = $1
        WHERE s.course_id = $2
      `, [req.user.id, course.id]);
      
      const progressInfo = progressInfoRes.rows[0];
      const total = parseInt(progressInfo.total, 10);
      const completed = parseInt(progressInfo.completed, 10);
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      enrolledCourses.push({ ...course, progress_percent: percent });
    }

    const totalCoursesRes = await db.query('SELECT COUNT(*) as count FROM courses WHERE is_published = true');
    const totalCourses = parseInt(totalCoursesRes.rows[0].count, 10);

    res.json({
      personas,
      cards,
      enrolledCourses,
      stats: {
        totalCoursesAvailable: totalCourses,
        enrolledCount: enrolledCourses.length
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
