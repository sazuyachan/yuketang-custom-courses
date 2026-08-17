@echo off
chcp 65001 >nul
cd /d "%~dp0"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
"$js = Get-Content '.\assets\main.js' -Raw -Encoding UTF8; ^
$json = Get-Content '.\config.json' -Raw -Encoding UTF8; ^
$js = $js -replace 'let\s+courses\s*=\s*\[[\s\S]*?\];', ('let courses = ' + $json + ';'); ^
Set-Clipboard -Value $js"

echo OK
pause
