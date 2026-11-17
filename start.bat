@echo off
title VokeProxy
cd /d "%~dp0"
if not defined VOKE_PORT set "VOKE_PORT=8899"
set "VOKE_DATA_DIR=%~dp0data"
set "VOKE_FARM_KEEPER=1"
start "" http://127.0.0.1:%VOKE_PORT%/admin
node.exe server.cjs
pause
