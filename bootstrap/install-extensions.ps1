# Extension Installer for Cursor/VS Code
# Checks if CLI exists and installs extensions only if missing

param(
    [string]$Editor = "cursor"
)

Write-Host "🔧 Extension Installer for $Editor" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan

# Check if editor CLI exists
try {
    $version = & $Editor --version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ $Editor CLI found: $version" -ForegroundColor Green
    } else {
        Write-Host "❌ $Editor CLI not found or not working" -ForegroundColor Red
        exit 1
    }
} catch {
    Write-Host "❌ $Editor CLI not found" -ForegroundColor Red
    exit 1
}

# List of extensions to install
$extensions = @(
    "eamodio.gitlens",
    "mhutchie.git-graph", 
    "github.vscode-pull-request-github",
    "ms-vscode.vscode-typescript-next",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-python.python",
    "ms-python.vscode-pylance",
    "ms-azuretools.vscode-docker",
    "EditorConfig.EditorConfig",
    "redhat.vscode-yaml",
    "bierner.markdown-preview-github-styles",
    "usernamehw.errorlens",
    "christian-kohler.path-intellisense",
    "mikestead.dotenv",
    "pkief.material-icon-theme",
    "ritwickdey.liveserver"
)

$installed = 0
$skipped = 0
$failed = 0

Write-Host "`n📦 Installing extensions..." -ForegroundColor Yellow

foreach ($ext in $extensions) {
    Write-Host "Checking $ext..." -NoNewline
    
    # Check if extension is already installed
    $installed_ext = & $Editor --list-extensions 2>$null | Where-Object { $_ -eq $ext }
    
    if ($installed_ext) {
        Write-Host " SKIPPED (already installed)" -ForegroundColor Yellow
        $skipped++
    } else {
        Write-Host " INSTALLING..." -NoNewline
        $result = & $Editor --install-extension $ext 2>$null
        if ($LASTEXITCODE -eq 0) {
            Write-Host " ✅ INSTALLED" -ForegroundColor Green
            $installed++
        } else {
            Write-Host " ❌ FAILED" -ForegroundColor Red
            $failed++
        }
    }
}

Write-Host "`n📊 Installation Summary:" -ForegroundColor Cyan
Write-Host "   ✅ Installed: $installed" -ForegroundColor Green
Write-Host "   ⏭️  Skipped: $skipped" -ForegroundColor Yellow
Write-Host "   ❌ Failed: $failed" -ForegroundColor Red

if ($failed -gt 0) {
    Write-Host "`n⚠️  Some extensions failed to install. You may need to install them manually." -ForegroundColor Yellow
}
