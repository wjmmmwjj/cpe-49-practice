@echo off
setlocal
cd /d "%~dp0"
if not exist "%~dp0dist\index.html" (
  echo Could not find dist\index.html.
  pause
  exit /b 1
)
where py >nul 2>nul
if errorlevel 1 (
  echo Python launcher py.exe is not available.
  pause
  exit /b 1
)
py -3 "%~dp0launch_offline.py"
if errorlevel 1 pause
endlocal
