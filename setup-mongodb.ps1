# MongoDB Setup Helper Script for Windows
# This script helps you set up MongoDB for CampusConnect

Write-Host "=== CampusConnect MongoDB Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB is installed
Write-Host "Checking if MongoDB is installed..." -ForegroundColor Yellow
$mongodPath = Get-Command mongod -ErrorAction SilentlyContinue

if ($mongodPath) {
    Write-Host "✓ MongoDB is installed!" -ForegroundColor Green
    Write-Host "Location: $($mongodPath.Source)" -ForegroundColor Gray
    
    # Check if MongoDB service is running
    $mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
    if ($mongoService) {
        if ($mongoService.Status -eq "Running") {
            Write-Host "✓ MongoDB service is running!" -ForegroundColor Green
        } else {
            Write-Host "⚠ MongoDB service is not running. Starting it..." -ForegroundColor Yellow
            Start-Service -Name "MongoDB" -ErrorAction SilentlyContinue
            Start-Sleep -Seconds 2
            if ((Get-Service -Name "MongoDB").Status -eq "Running") {
                Write-Host "✓ MongoDB service started!" -ForegroundColor Green
            } else {
                Write-Host "✗ Could not start MongoDB service. You may need to run as Administrator." -ForegroundColor Red
            }
        }
    }
    
    Write-Host ""
    Write-Host "Creating .env file for local MongoDB..." -ForegroundColor Yellow
    $envContent = @"
MONGODB_URI=mongodb://localhost:27017/campusconnect
PORT=5000
"@
    
    if (!(Test-Path "backend\.env")) {
        Set-Content -Path "backend\.env" -Value $envContent
        Write-Host "✓ Created backend\.env file" -ForegroundColor Green
    } else {
        Write-Host "⚠ backend\.env already exists. Skipping..." -ForegroundColor Yellow
    }
    
} else {
    Write-Host "✗ MongoDB is not installed locally." -ForegroundColor Red
    Write-Host ""
    Write-Host "You have two options:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Option 1: Use MongoDB Atlas (Cloud - Recommended)" -ForegroundColor Yellow
    Write-Host "  1. Go to: https://www.mongodb.com/cloud/atlas/register" -ForegroundColor Gray
    Write-Host "  2. Create a free account and cluster" -ForegroundColor Gray
    Write-Host "  3. Get your connection string" -ForegroundColor Gray
    Write-Host "  4. Update backend\.env with your connection string" -ForegroundColor Gray
    Write-Host ""
    Write-Host "Option 2: Install MongoDB Locally" -ForegroundColor Yellow
    Write-Host "  1. Download from: https://www.mongodb.com/try/download/community" -ForegroundColor Gray
    Write-Host "  2. Install MongoDB Community Server" -ForegroundColor Gray
    Write-Host "  3. Run this script again" -ForegroundColor Gray
    Write-Host ""
    Write-Host "See MONGODB_SETUP.md for detailed instructions." -ForegroundColor Cyan
}

Write-Host ""
Write-Host "=== Setup Complete ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Make sure your .env file is configured in backend\.env" -ForegroundColor Gray
Write-Host "  2. Install dependencies: cd backend && npm install" -ForegroundColor Gray
Write-Host "  3. Start the server: npm start" -ForegroundColor Gray
Write-Host ""

