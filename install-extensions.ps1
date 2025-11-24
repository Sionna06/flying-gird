# PowerShell script to install VS Code extensions
Write-Host "Installing VS Code Extensions for React Development..." -ForegroundColor Cyan
Write-Host ""

$extensions = @(
    "dsznajder.es7-react-js-snippets",
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "formulahendry.auto-rename-tag",
    "eamodio.gitlens"
)

foreach ($ext in $extensions) {
    Write-Host "Installing: $ext" -ForegroundColor Yellow
    code --install-extension $ext
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Installed: $ext" -ForegroundColor Green
    } else {
        Write-Host "✗ Failed to install: $ext" -ForegroundColor Red
    }
    Write-Host ""
}

Write-Host "Done! Please reload VS Code for extensions to take effect." -ForegroundColor Cyan

