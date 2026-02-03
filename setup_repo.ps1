# PowerShell Script to Setup GitHub Repo

# 1. Initialize Git if not already done
if (-not (Test-Path ".git")) {
    git init
    Write-Host "Initialized Git repository." -ForegroundColor Green
}

# 2. Add all files
git add .
Write-Host "Added all files to staging." -ForegroundColor Green

# 3. Commit
git commit -m "Initial commit of Imposter Game"
Write-Host "Committed files." -ForegroundColor Green

# 4. Ask user for Repo URL
$repoUrl = Read-Host "Please paste your GitHub Repository URL (e.g., https://github.com/username/imposter-game.git)"

if ($repoUrl) {
    # Check if remote exists, remove if so (to be safe/clean)
    if (git remote | Select-String "origin") {
        git remote remove origin
    }
    
    git remote add origin $repoUrl
    git branch -M main
    git push -u origin main
    
    Write-Host " Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "Go to your Repository Settings > Pages > Select 'GitHub Actions' as the source." -ForegroundColor Cyan
} else {
    Write-Host "No URL provided. You can push manually later." -ForegroundColor Yellow
}
