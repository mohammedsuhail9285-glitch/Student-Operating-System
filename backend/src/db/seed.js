import 'dotenv/config';
import bcrypt from 'bcryptjs';
import db from './index.js';

const seed = async () => {
  console.log('Connecting to database...');
  try {
    await db.initDb();

    console.log('Seeding database...');
    // 1. Clear existing data
    await db.query('DELETE FROM lecture_progress');
    await db.query('DELETE FROM enrollments');
    await db.query('DELETE FROM lectures');
    await db.query('DELETE FROM sections');
    await db.query('DELETE FROM courses');
    await db.query('DELETE FROM profiles');
    await db.query('DELETE FROM users');

    // 2. Create admin user
    const adminHash = bcrypt.hashSync('admin123', 10);
    const adminRes = await db.query(
      'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id',
      ['admin@aisos.com', adminHash, 'admin']
    );
    const adminId = adminRes.rows[0].id;
    await db.query(
      'INSERT INTO profiles (user_id, full_name, personas) VALUES ($1, $2, $3)',
      [adminId, 'Admin User', ['school', 'college', 'jobseeker', 'learner']]
    );

    // 3. Create demo student
    const studentHash = bcrypt.hashSync('student123', 10);
    const studentRes = await db.query(
      'INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING id',
      ['student@aisos.com', studentHash, 'student']
    );
    const studentId = studentRes.rows[0].id;
    await db.query(
      'INSERT INTO profiles (user_id, full_name, personas) VALUES ($1, $2, $3)',
      [studentId, 'Demo Student', ['school', 'learner']]
    );

    // 4. Create sample courses
    const courses = [
      {
        title: 'Python for Beginners',
        description: 'Learn Python programming from scratch.',
        category: 'Programming',
        thumbnail_url: 'https://images.unsplash.com/photo-1526379095098-d400fd0bfce8?auto=format&fit=crop&w=600&q=80',
        instructor_name: 'Code Academy',
        difficulty: 'beginner',
        is_published: true,
        sections: [
          {
            title: 'Introduction to Python',
            lectures: [
              { title: 'What is Python?', type: 'video', content: 'rfscVS0vtbw', duration: 15 },
              { title: 'Installing Python', type: 'video', content: 'kqtD5dpn9C8', duration: 10 }
            ]
          },
          {
            title: 'Basic Concepts',
            lectures: [
              { title: 'Variables & Data Types', type: 'video', content: '_uQrJ0TkZlc', duration: 25 },
              { title: 'Control Flow', type: 'text', content: '# Control Flow\n\nIf/else statements...', duration: 5 }
            ]
          }
        ]
      },
      {
        title: 'Data Structures & Algorithms',
        description: 'Master core CS concepts for technical interviews.',
        category: 'Computer Science',
        thumbnail_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
        instructor_name: 'Tech Interview Pro',
        difficulty: 'intermediate',
        is_published: true,
        sections: [
          {
            title: 'Arrays & Strings',
            lectures: [
              { title: 'Introduction to Arrays', type: 'video', content: '8hly31xKli0', duration: 20 },
              { title: 'Two Pointers Technique', type: 'video', content: 'RBSGKlAvoiM', duration: 30 }
            ]
          }
        ]
      }
    ];

    for (const courseData of courses) {
      const { sections, ...cData } = courseData;
      const courseRes = await db.query(`
        INSERT INTO courses (title, description, category, thumbnail_url, instructor_name, difficulty, is_published)
        VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id
      `, [cData.title, cData.description, cData.category, cData.thumbnail_url, cData.instructor_name, cData.difficulty, cData.is_published]);
      const courseId = courseRes.rows[0].id;

      for (let sIdx = 0; sIdx < sections.length; sIdx++) {
        const section = sections[sIdx];
        const sectionRes = await db.query(
          'INSERT INTO sections (course_id, title, sort_order) VALUES ($1, $2, $3) RETURNING id',
          [courseId, section.title, sIdx]
        );
        const sectionId = sectionRes.rows[0].id;

        for (let lIdx = 0; lIdx < section.lectures.length; lIdx++) {
          const lecture = section.lectures[lIdx];
          await db.query(
            'INSERT INTO lectures (section_id, title, type, content, duration_minutes, sort_order) VALUES ($1, $2, $3, $4, $5, $6)',
            [sectionId, lecture.title, lecture.type, lecture.content, lecture.duration, lIdx]
          );
        }
      }
    }

    console.log('Database seeded successfully!');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    process.exit();
  }
};

seed();
