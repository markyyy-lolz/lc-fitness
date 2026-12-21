@echo off
cd /d "%~dp0"
"%WINDIR%\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /out:LCFitness.exe /reference:System.Windows.Forms.dll Launcher.cs || exit /b 1
copy /Y LCFitness.exe LCFitness-Kiosk.exe
