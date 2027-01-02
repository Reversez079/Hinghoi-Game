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
  %PY% voice-home.py ask --out new-ask2 --takes 12 --top 6 --minutes 100000 %* && %PY% voice-home.py rest --out new-rest --minutes 100000 %* && goto done
)
echo.
echo Some sentences are not finished. Double-click this file again to continue.
pause
exit /b 1
:done
echo.
echo ALL DONE. Open new-ask2\listen.html and new-rest\listen.html
pause
