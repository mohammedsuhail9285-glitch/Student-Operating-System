@echo off
echo ==============================================
echo   AI Student Operating System (AI-SOS)
echo ==============================================

start "AI-SOS Backend" cmd /k "cd backend && npm run dev"
start "AI-SOS Frontend" cmd /k "cd frontend && npm run dev"

echo Starting services...
echo Backend API will run on http://localhost:8000
echo Frontend UI will run on http://localhost:5173
echo.
echo Press any key to exit this window...
pause >nul
