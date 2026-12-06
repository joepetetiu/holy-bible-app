@echo off
title The Holy Bible - Multi-Language Web & Mobile App
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  echo Starting local server on http://127.0.0.1:4173 ...
  start "" http://127.0.0.1:4173
  node server.mjs
) else (
  echo Opening index.html directly in your default browser...
  start "" "index.html"
)
