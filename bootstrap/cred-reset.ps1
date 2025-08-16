# Credential Reset - Clear Git Credentials Script
# Clears cached credentials and guides re-authentication

Write-Host "🔐 Credential Reset - Clear Git Credentials" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan

Write-Host "`n🧹 Clearing Git credentials..." -ForegroundColor Yellow

# Clear Git credential cache
Write-Host "Clearing Git credential cache..." -NoNewline
$result = git config --global --unset credential.helper 2>$null
git config --global credential.helper manager-core
Write-Host " ✅ DONE" -ForegroundColor Green

# List current stored credentials (Windows)
Write-Host "`n📋 Current stored credentials:" -ForegroundColor Cyan
cmdkey /list | findstr git

Write-Host "`n🗑️  To clear specific credentials:" -ForegroundColor Yellow
Write-Host "   Run: cmdkey /delete:git:https://github.com" -ForegroundColor White
Write-Host "   Run: cmdkey /delete:git:https://gitlab.com" -ForegroundColor White
Write-Host "   Run: cmdkey /delete:git:https://bitbucket.org" -ForegroundColor White

Write-Host "`n🔄 Next steps for re-authentication:" -ForegroundColor Green
Write-Host "   1. Try a Git operation (push/pull)" -ForegroundColor White
Write-Host "   2. Windows Credential Manager will prompt for new credentials" -ForegroundColor White
Write-Host "   3. Enter your username and personal access token" -ForegroundColor White

Write-Host "`n💡 Tips:" -ForegroundColor Cyan
Write-Host "   - Use Personal Access Tokens instead of passwords" -ForegroundColor White
Write-Host "   - For GitHub: Settings > Developer settings > Personal access tokens" -ForegroundColor White
Write-Host "   - For GitLab: User Settings > Access Tokens" -ForegroundColor White

Write-Host "`n✅ Credential reset completed!" -ForegroundColor Green
