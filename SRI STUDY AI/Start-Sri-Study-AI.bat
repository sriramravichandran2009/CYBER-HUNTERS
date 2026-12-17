@echo off
title Sri Study AI - Local Server
echo Starting Sri Study AI local server (enables free OCR on scanned PDFs)...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve-local.ps1"
