import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import db from '../db/index.js';
import { requireAuth } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();
router.use(requireAuth);

const uploadDir = path.join(__dirname, '../../../uploads/resumes');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${req.user.id}-${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const profileRes = await db.query('SELECT * FROM profiles WHERE user_id = $1', [req.user.id]);
    if (profileRes.rowCount === 0) return res.status(404).json({ error: 'Profile not found' });
    
    res.json(profileRes.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/', async (req, res) => {
  const { full_name, personas, education_level, board_or_university, class_or_year, subjects_of_interest, career_goal } = req.body;
  try {
    await db.query(`
      UPDATE profiles 
      SET full_name = $1, personas = $2, education_level = $3, board_or_university = $4, class_or_year = $5, subjects_of_interest = $6, career_goal = $7, updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $8
    `, [
      full_name,
      personas || [],
      education_level || null,
      board_or_university || null,
      class_or_year || null,
      subjects_of_interest || [],
      career_goal || null,
      req.user.id
    ]);
    
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/resume', upload.single('resume'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  
  try {
    const resumePath = `/uploads/resumes/${req.file.filename}`;
    await db.query('UPDATE profiles SET resume_path = $1, updated_at = CURRENT_TIMESTAMP WHERE user_id = $2', [resumePath, req.user.id]);
    
    res.json({ success: true, resume_path: resumePath });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
