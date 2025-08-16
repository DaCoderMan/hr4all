# Git Nuke Hooks - Bypass Git Hooks Script
# Temporarily bypass hooks for commit & push operations

Write-Host "⚠️  Git Nuke Hooks - Bypass Git Hooks" -ForegroundColor Red
Write-Host "=====================================" -ForegroundColor Red
Write-Host "`n🚨 WARNING: This script bypasses Git hooks!" -ForegroundColor Red
Write-Host "   - Pre-commit hooks will be skipped" -ForegroundColor Yellow
Write-Host "   - Pre-push hooks will be skipped" -ForegroundColor Yellow
Write-Host "   - This may bypass important checks!" -ForegroundColor Yellow

$confirmation = Read-Host "`nAre you sure you want to continue? (y/N)"
if ($confirmation -ne "y" -and $confirmation -ne "Y") {
    Write-Host "❌ Operation cancelled." -ForegroundColor Red
    exit 0
}

Write-Host "`n🔧 Committing with --no-verify..." -ForegroundColor Cyan
$commit_message = Read-Host "Enter commit message"

if ($commit_message) {
    $result = git commit -m $commit_message --no-verify
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Commit successful (hooks bypassed)" -ForegroundColor Green
    } else {
        Write-Host "❌ Commit failed" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "❌ No commit message provided" -ForegroundColor Red
    exit 1
}

$push_confirm = Read-Host "`nPush to remote? (y/N)"
if ($push_confirm -eq "y" -or $push_confirm -eq "Y") {
    Write-Host "🚀 Pushing with --no-verify..." -ForegroundColor Cyan
    $result = git push --no-verify
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Push successful (hooks bypassed)" -ForegroundColor Green
    } else {
        Write-Host "❌ Push failed" -ForegroundColor Red
    }
}

Write-Host "`n⚠️  Remember: Hooks were bypassed. Review your changes!" -ForegroundColor Yellow
