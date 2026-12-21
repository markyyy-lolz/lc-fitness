@echo off
setlocal
cd /d "%~dp0"
where npx.cmd >nul 2>&1 || (echo Install Node.js LTS first. & pause & exit /b 1)
echo Deploy LC Fitness to lc-fitness-44384. Use the Google account that owns this project.
call npx.cmd --yes firebase-tools login || goto fail
call npx.cmd --yes firebase-tools deploy --only "firestore:rules,hosting" --project lc-fitness-44384 || goto fail
>project.txt echo lc-fitness-44384
echo Deployment complete. The Windows app now opens https://lc-fitness-44384.web.app/
pause
exit /b 0
:fail
echo Deployment did not finish. Check the messages above.
pause
exit /b 1
