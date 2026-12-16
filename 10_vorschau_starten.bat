@echo off
rem Startet die lokale Vorschau der Website von eder & friends.
rem Danach im Browser oeffnen: http://127.0.0.1:4321/
cd /d "%~dp0"
npx astro dev --port 4321 --host 127.0.0.1
