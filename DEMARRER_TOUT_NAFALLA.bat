@echo off
chcp 65001 >nul
title NAFALLA Technologie - Demarrage Complet de l'Ecosysteme
color 0B

echo ====================================================================
echo   NAFALLA TECHNOLOGIE - DEMARRAGE AUTOMATIQUE DE TOUS LES SERVICES
echo ====================================================================
echo.

cd /d c:\projets\Naffala

echo [1/4] Verification de Docker Desktop...
docker info >nul 2>&1
if errorlevel 1 (
    echo Docker n'est pas encore lance. Ouverture de Docker Desktop...
    start "" "C:\Program Files\Docker\Docker\Docker Desktop.exe"
    echo Attente du demarrage de Docker (25 secondes)...
    timeout /t 25 /nobreak >nul
)

echo [2/4] Demarrage de la stack Docker (WordPress, MariaDB, n8n, Evolution API)...
docker compose up -d

echo [3/4] Redemarrage propre des 4 tunnels HTTPS Cloudflare...
docker restart naffala-tunnel-front naffala-tunnel-wp naffala-tunnel-n8n naffala-tunnel-evo >nul 2>&1
timeout /t 10 /nobreak >nul

echo [4/4] Demarrage du serveur Next.js (Port 3000)...
start "NAFALLA Next.js (Port 3000)" cmd /k "cd /d c:\projets\Naffala\frontend && npm run start -- -H 0.0.0.0 -p 3000"

echo.
echo Extraction de vos liens HTTPS actifs dans LIENS_ACTIFS.txt...
powershell -NoProfile -Command ^
  "$out = @('=== LIENS ACTIFS NAFALLA TECHNOLOGIE (' + (Get-Date -Format 'dd/MM/yyyy HH:mm') + ') ===', '');" ^
  "$map = @(@('Site Web NAFALLA','naffala-tunnel-front'),@('WordPress Admin (/wp-admin/)','naffala-tunnel-wp'),@('n8n Automatisation','naffala-tunnel-n8n'),@('Evolution API (/manager)','naffala-tunnel-evo'));" ^
  "foreach($item in $map){ $logs = docker logs $item[1] 2>&1 | Out-String; $m = [regex]::Matches($logs, 'https://[a-z0-9-]+\.trycloudflare\.com'); $url = if($m.Count -gt 0){ $m[$m.Count-1].Value } else { '(tunnel non cree - lancer via docker run)' }; $out += ($item[0] + ' : ' + $url) };" ^
  "$out += ''; $out += 'Liens locaux : Site http://localhost:3000 | WP http://localhost:8080/wp-admin | n8n http://localhost:5678 | Evolution http://localhost:8085/manager';" ^
  "$out | Set-Content -Path 'c:\projets\Naffala\LIENS_ACTIFS.txt' -Encoding UTF8;" ^
  "$out | Write-Host"

echo.
echo ====================================================================
echo   TOUT EST LANCE ! Les liens sont aussi sauvegardes dans :
echo   c:\projets\Naffala\LIENS_ACTIFS.txt
echo ====================================================================
pause
