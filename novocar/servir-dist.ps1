$ErrorActionPreference = 'Stop'

$dist = Join-Path $PSScriptRoot 'dist\novocar\browser'

if (-not (Test-Path $dist)) {
    Write-Host 'A pasta dist nao existe. Rode primeiro:' -ForegroundColor Yellow
    Write-Host '  npx ng build' -ForegroundColor Yellow
    exit 1
}

Write-Host "Servindo $dist em http://localhost:4200" -ForegroundColor Green
Write-Host 'Pressione Ctrl+C para encerrar.' -ForegroundColor DarkGray

npx --yes serve -s $dist -l 4200
