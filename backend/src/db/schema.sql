-- Users & Auth
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Profiles
CREATE TABLE IF NOT EXISTS profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  full_name VARCHAR(255),
  personas TEXT[] DEFAULT '{}',
  education_level VARCHAR(50),
  board_or_university VARCHAR(255),
  class_or_year VARCHAR(50),
  subjects_of_interest TEXT[] DEFAULT '{}',
  career_goal TEXT,
  resume_path VARCHAR(500),
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Courses
CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  thumbnail_url VARCHAR(500),
  instructor_name VARCHAR(255),
  difficulty VARCHAR(20) DEFAULT 'beginner' CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sections (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS lectures (
  id SERIAL PRIMARY KEY,
  section_id INTEGER REFERENCES sections(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  type VARCHAR(20) DEFAULT 'video' CHECK (type IN ('video', 'text', 'quiz')),
  content TEXT,
  duration_minutes INTEGER,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS enrollments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, course_id)
);

CREATE TABLE IF NOT EXISTS lecture_progress (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  lecture_id INTEGER REFERENCES lectures(id) ON DELETE CASCADE,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, lecture_id)
);

-- Placeholder tables for future phases
CREATE TABLE IF NOT EXISTS boards (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS classes (
  id SERIAL PRIMARY KEY,
  board_id INTEGER REFERENCES boards(id),
  name VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS subjects_catalog (
  id SERIAL PRIMARY KEY,
  class_id INTEGER REFERENCES classes(id),
  name VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS chapters (
  id SERIAL PRIMARY KEY,
  subject_id INTEGER REFERENCES subjects_catalog(id),
  name VARCHAR(255),
  sort_order INTEGER
);

CREATE TABLE IF NOT EXISTS questions (
  id SERIAL PRIMARY KEY,
  chapter_id INTEGER REFERENCES chapters(id),
  question_number VARCHAR(20),
  question_text TEXT,
  textbook_reference VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS video_resources (
  id SERIAL PRIMARY KEY,
  question_id INTEGER REFERENCES questions(id),
  youtube_url VARCHAR(500),
  timestamp_start INTEGER,
  source_channel VARCHAR(255),
  is_verified BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS scholarships (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  eligibility_criteria JSONB,
  deadline DATE,
  award_amount VARCHAR(100),
  apply_url VARCHAR(500),
  is_active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS scholarship_applications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  scholarship_id INTEGER REFERENCES scholarships(id),
  status VARCHAR(30) DEFAULT 'interested',
  applied_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS resumes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  file_path VARCHAR(500),
  parsed_skills TEXT[] DEFAULT '{}',
  parsed_experience JSONB,
  parsed_education JSONB,
  uploaded_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS role_requirements (
  id SERIAL PRIMARY KEY,
  role_title VARCHAR(255),
  company_archetype VARCHAR(255),
  required_skills TEXT[] DEFAULT '{}',
  description TEXT
);

CREATE TABLE IF NOT EXISTS test_scores (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  subject VARCHAR(100),
  test_type VARCHAR(50),
  marks_obtained DECIMAL,
  max_marks DECIMAL,
  test_date DATE
);
