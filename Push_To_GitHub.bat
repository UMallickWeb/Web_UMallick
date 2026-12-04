@echo off
cd /d "%~dp0"
echo ====================================================================
echo Connecting to GitHub account: mallickuzzwal
echo ====================================================================

git credential-manager github list | findstr /i "^mallickuzzwal$" >nul 2>&1
if %errorlevel% neq 0 (
    echo Opening GitHub Browser Sign-In for 'mallickuzzwal'...
    echo Please click "Sign in with your browser" in the popup window!
    git credential-manager github login
)

git config credential.helper manager
git config credential.https://github.com.username mallickuzzwal
git remote set-url origin https://github.com/mallickuzzwal/mallickuzzwal.github.io.git

git add .
git diff --cached --quiet
if %errorlevel% neq 0 (
    git commit -m "Update academic website"
)

echo.
echo Pushing files to https://github.com/mallickuzzwal/mallickuzzwal.github.io ...
git push -u origin main
echo.
echo ====================================================================
echo Done! In 1-2 minutes, open: https://mallickuzzwal.github.io/
echo ====================================================================
pause
