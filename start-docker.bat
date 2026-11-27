@echo off
echo =======================================================
echo   IEEE TOGU - Tek Web Imaci ile Baslatiliyor...
echo =======================================================
docker compose up --build -d --wait
if errorlevel 1 exit /b 1
echo.
echo =======================================================
echo   Sistem ayaga kalkti!
echo   API Health : http://localhost:3000/api/health
echo   Uye girisi icin PUBLIC_BASE_URL adresini kullanin.
echo =======================================================
pause
