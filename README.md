# AI Student Operating System (AI-SOS)

A multi-sided educational platform built for:
- 🎓 **School Students** (Video solutions, syllabus tracking)
- 🏫 **College Students** (Study materials, scholarships)
- 💼 **Job Seekers** (Resume analysis, career paths)
- 📚 **Lifelong Learners** (Course catalog, skill paths)

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express, PostgreSQL
- **Authentication**: JWT via HTTP-only Cookies

## Getting Started

### 1. Prerequisites
- Node.js (v18+)
- PostgreSQL (Local or Cloud)

### 2. Setup Database
Ensure PostgreSQL is running. Create a database called `aisos` (or another name of your choice).

### 3. Backend Setup
```bash
cd backend
npm install
```
Copy `backend/.env.example` to `backend/.env` and update your PostgreSQL `DATABASE_URL`.
Seed the database:
```bash
npm run seed
```

### 4. Frontend Setup
```bash
cd frontend
npm install
```

### 5. Start the Application
You can use the provided Windows batch script:
```bash
start.bat
```
Or start them manually in two terminals:
- Backend: `cd backend && npm run dev`
- Frontend: `cd frontend && npm run dev`

## Default Admin Credentials
- Email: `admin@aisos.com`
- Password: `admin123`
