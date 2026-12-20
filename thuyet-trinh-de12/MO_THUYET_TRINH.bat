@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   MO WEB THUYET TRINH DE 12 - QUAN LY QUAN CA PHE (NHOM 4)
echo ============================================================
echo.
if exist "dist\index.html" (
  echo Dang mo ban dong goi moi nhat tai http://127.0.0.1:4173 ...
  where python >nul 2>nul
  if %errorlevel%==0 (
    start "" /b cmd /c "timeout /t 1 /nobreak >nul & start "" "http://127.0.0.1:4173/?v=%RANDOM%""
    python -c "import http.server, functools; H = type('NoCache', (http.server.SimpleHTTPRequestHandler,), {'end_headers': lambda self: (self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate'), http.server.SimpleHTTPRequestHandler.end_headers(self))}); http.server.ThreadingHTTPServer(('127.0.0.1', 4173), functools.partial(H, directory='dist')).serve_forever()"
  ) else (
    start "" /b cmd /c "timeout /t 2 /nobreak >nul & start "" "http://localhost:4173/?v=%RANDOM%""
    npx vite preview --port 4173
  )
) else (
  echo Dang chay dev server tai http://localhost:5173 ...
  start "" "http://localhost:5173"
  npm run dev
)
