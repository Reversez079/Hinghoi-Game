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
for /L %%i in (1,1,3) do (
  "..\env\Scripts\python.exe" voice-home.py ask --out new-ask --minutes 100000 %*
  if not errorlevel 1 goto done
)
echo.
echo Some sentences are not finished. Double-click this file again to continue.
pause
exit /b 1
:done
echo.
echo ALL DONE. Open new-ask\listen.html
pause
