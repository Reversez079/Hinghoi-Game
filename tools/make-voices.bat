@echo off
chcp 65001 >nul
title Hinghoi voices
cd /d "%~dp0"
set PYTHONUTF8=1
set PYTHONWARNINGS=ignore
set TQDM_DISABLE=1
set HF_HUB_OFFLINE=1
set TRANSFORMERS_VERBOSITY=error
set PYTHONDONTWRITEBYTECODE=1
set PY="..\env\Scripts\python.exe"
for /L %%i in (1,1,3) do (
  %PY% voice-home.py name --out names --takes 9 --top 4 --minutes 100000 %* && goto done
)
echo.
echo Some names are not finished. Double-click this file again to continue.
pause
exit /b 1
:done
echo.
echo ALL DONE. Open names\listen.html
pause
