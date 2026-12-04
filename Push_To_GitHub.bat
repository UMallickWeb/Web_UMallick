@echo off
cd /d "%~dp0"
echo ====================================================================
echo Updating https://mallickuzzwal.github.io/ ...
echo ====================================================================

git config credential.helper manager
git remote set-url origin https://github.com/mallickuzzwal/mallickuzzwal.github.io.git

git add .
git diff --cached --quiet
if %errorlevel% neq 0 (
    git commit -m "Update academic website"
)

git push origin main
echo.
echo ====================================================================
echo Done! Changes will appear on https://mallickuzzwal.github.io/ in ~45s.
echo ====================================================================
pause
