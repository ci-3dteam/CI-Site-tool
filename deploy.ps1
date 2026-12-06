param(
    [string]$Message = ""
)

$ErrorActionPreference = "Stop"
$gitExe = if (Get-Command git -ErrorAction SilentlyContinue) { "git" } elseif (Test-Path "C:\Program Files\Git\cmd\git.exe") { "C:\Program Files\Git\cmd\git.exe" } else { throw "Git is not installed." }

Push-Location $PSScriptRoot
try {
    $status = & $gitExe status --porcelain
    if (-not $status) {
        Write-Host "No changes to deploy. GitHub is already up to date." -ForegroundColor Green
        Write-Host "Live URL: https://ci-3dteam.github.io/CI-Site-tool/"
        exit 0
    }

    if ([string]::IsNullOrWhiteSpace($Message)) {
        $Message = "Deploy CI3D Tool Website ($(Get-Date -Format 'yyyy-MM-dd HH:mm'))"
    }

    Write-Host "Staging changes..." -ForegroundColor Cyan
    & $gitExe add -A

    Write-Host "Committing: $Message" -ForegroundColor Cyan
    & $gitExe commit -m $Message

    Write-Host "Pushing to GitHub (origin/main)..." -ForegroundColor Cyan
    & $gitExe push -u origin main

    Write-Host "`nDeploy complete! GitHub Pages will update within ~30-60 seconds:" -ForegroundColor Green
    Write-Host "https://ci-3dteam.github.io/CI-Site-tool/" -ForegroundColor Yellow
}
finally {
    Pop-Location
}
