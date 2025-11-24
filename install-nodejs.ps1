# PowerShell script to help install Node.js
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Node.js Installation Helper" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Node.js is required to run this React project." -ForegroundColor Yellow
Write-Host ""
Write-Host "Steps to install:" -ForegroundColor Green
Write-Host "1. Opening Node.js download page in your browser..." -ForegroundColor White
Write-Host "2. Download the LTS (Long Term Support) version" -ForegroundColor White
Write-Host "3. Run the installer and follow the prompts" -ForegroundColor White
Write-Host "4. RESTART your computer after installation" -ForegroundColor Yellow
Write-Host "5. Open a new terminal and run: npm install" -ForegroundColor White
Write-Host ""
Write-Host "Opening download page..." -ForegroundColor Cyan
Start-Process "https://nodejs.org/"

