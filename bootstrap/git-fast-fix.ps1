# Git Fast Fix - Maintenance and Optimization Script
# Runs git maintenance tasks to improve performance

Write-Host "🔧 Git Fast Fix - Maintenance and Optimization" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan

# Check if we're in a git repository
if (-not (Test-Path ".git")) {
    Write-Host "❌ Not in a git repository. Please run this from a git repository root." -ForegroundColor Red
    exit 1
}

Write-Host "`n🧹 Running git maintenance tasks..." -ForegroundColor Yellow

# Run aggressive garbage collection
Write-Host "Running git gc --aggressive..." -NoNewline
$result = git gc --aggressive 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host " ✅ DONE" -ForegroundColor Green
}
else {
    Write-Host " ❌ FAILED" -ForegroundColor Red
}

# Run incremental repack
Write-Host "Running git maintenance run --task=incremental-repack..." -NoNewline
$result = git maintenance run --task=incremental-repack 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host " ✅ DONE" -ForegroundColor Green
}
else {
    Write-Host " ❌ FAILED" -ForegroundColor Red
}

# Fetch all and prune
Write-Host "Running git fetch --all --prune..." -NoNewline
$result = git fetch --all --prune 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host " ✅ DONE" -ForegroundColor Green
}
else {
    Write-Host " ❌ FAILED" -ForegroundColor Red
}

Write-Host "`n📊 Current Git Status:" -ForegroundColor Cyan
git status --porcelain

Write-Host "`n✅ Git maintenance completed!" -ForegroundColor Green
