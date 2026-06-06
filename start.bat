@echo off
echo Starting Digital Twin Project...

:: Start MongoDB
start "MongoDB" cmd /k "mongod --dbpath C:\data\db"

timeout /t 3 /nobreak

:: Start Backend
start "Backend" cmd /k "cd /d C:\Users\User\digital-twin\backend && npm run dev"

timeout /t 2 /nobreak

:: Start ML Service
start "ML Service" cmd /k "cd /d C:\Users\User\digital-twin\ml-service && call venv\Scripts\activate.bat && python app.py"

timeout /t 2 /nobreak

:: Start Frontend
start "Frontend" cmd /k "cd /d C:\Users\User\digital-twin\frontend && npm run dev"

echo All services started!
echo Open browser: http://localhost:5173
pause