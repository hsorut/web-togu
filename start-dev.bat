@echo off
echo =======================================================
echo   IEEE TOGU - Gelistirici Modu Baslatiliyor...
echo =======================================================
start "IEEE TOGU Backend" cmd /k "cd backend && npm run dev"
start "IEEE TOGU Frontend" cmd /k "cd frontend && npm run dev"
echo.
echo   Backend: http://localhost:5000
echo   Frontend: http://localhost:3000
echo =======================================================
