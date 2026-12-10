@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   2027机场库 (2027jichangku.homes) 本地完整站点预览
echo ========================================================
echo 正在启动本地 Astro 预览服务器 (http://127.0.0.1:4327/)...
start "" cmd /c "timeout /t 2 >nul && start http://127.0.0.1:4327/"
npx.cmd astro preview --port 4327 --host 127.0.0.1
pause
