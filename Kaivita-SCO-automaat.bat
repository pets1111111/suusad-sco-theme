@echo off
title SUUSAD.EE SCO automaat
echo Kaivitan 30 sek automaatse tagasitoomise...
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "Unblock-File -Path '%~dp0sco-auto-return.ps1' -ErrorAction SilentlyContinue"
start "SUUSAD.EE SCO automaat" /min powershell.exe -NoProfile -ExecutionPolicy Bypass -NoExit -File "%~dp0sco-auto-return.ps1"
