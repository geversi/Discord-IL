@echo off
title Discord IL installer
echo Installing Discord IL for the Discord desktop app...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; try { $d=Join-Path $env:TEMP 'DiscordIL'; if(Test-Path $d){Remove-Item $d -Recurse -Force}; New-Item -ItemType Directory $d | Out-Null; [Net.ServicePointManager]::SecurityProtocol='Tls12'; $z=Join-Path $d 's.zip'; Invoke-WebRequest 'https://codeload.github.com/geversi/Discord-IL/zip/refs/heads/main' -OutFile $z -UseBasicParsing; Expand-Archive $z $d; $s=Get-ChildItem $d -Recurse -Filter install.ps1 | Select-Object -First 1; & $s.FullName } catch { Write-Host $_ -ForegroundColor Red }"
pause
