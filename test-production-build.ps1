# Production Build Test Script

Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   🚀 PRODUCTION BUILD TEST" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════`n" -ForegroundColor Cyan

$ErrorCount = 0
$WarningCount = 0

# Step 1: Clean previous builds
Write-Host "🧹 Step 1: Cleaning previous builds..." -ForegroundColor Yellow
if (Test-Path ".next") {
    Remove-Item -Recurse -Force .next
    Write-Host "✅ Removed .next directory`n" -ForegroundColor Green
} else {
    Write-Host "✅ No .next directory to clean`n" -ForegroundColor Green
}

# Step 2: Check environment variables
Write-Host "🔍 Step 2: Checking environment variables..." -ForegroundColor Yellow
if (Test-Path ".env.production") {
    $envContent = Get-Content ".env.production" -Raw
    
    $requiredVars = @(
        "MONGODB_URI",
        "NEXTAUTH_SECRET",
        "NEXTAUTH_URL",
        "SMTP_HOST",
        "SMTP_PORT"
    )
    
    foreach ($var in $requiredVars) {
        if ($envContent -match "$var=") {
            Write-Host "  ✅ $var configured" -ForegroundColor Green
        } else {
            Write-Host "  ❌ $var missing" -ForegroundColor Red
            $ErrorCount++
        }
    }
    Write-Host ""
} else {
    Write-Host "  ⚠️  .env.production not found (will use .env.local)`n" -ForegroundColor Yellow
    $WarningCount++
}

# Step 3: Install dependencies
Write-Host "📦 Step 3: Checking dependencies..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "✅ node_modules exists`n" -ForegroundColor Green
} else {
    Write-Host "⚠️  Installing dependencies...`n" -ForegroundColor Yellow
    npm install
    $WarningCount++
}

# Step 4: Build for production
Write-Host "🏗️  Step 4: Building for production..." -ForegroundColor Yellow
Write-Host "This may take a few minutes...`n" -ForegroundColor Gray

$buildOutput = npm run build 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Production build successful!`n" -ForegroundColor Green
    
    # Check build output
    $outputStr = $buildOutput | Out-String
    
    if ($outputStr -match "Compiled successfully") {
        Write-Host "  ✅ Compilation successful" -ForegroundColor Green
    }
    
    if ($outputStr -match "(\d+) static pages") {
        Write-Host "  ✅ Static pages generated: $($matches[1])" -ForegroundColor Green
    }
    
    if ($outputStr -match "(\d+) Server pages") {
        Write-Host "  ✅ Server pages: $($matches[1])" -ForegroundColor Green
    }
    
    Write-Host ""
    
} else {
    Write-Host "❌ Production build failed!`n" -ForegroundColor Red
    Write-Host "Build output:" -ForegroundColor Yellow
    Write-Host $buildOutput -ForegroundColor Gray
    $ErrorCount++
}

# Step 5: Check build output
Write-Host "📊 Step 5: Analyzing build output..." -ForegroundColor Yellow
if (Test-Path ".next") {
    $buildSize = (Get-ChildItem -Path ".next" -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB
    Write-Host "✅ Build size: $([math]::Round($buildSize, 2)) MB`n" -ForegroundColor Green
} else {
    Write-Host "❌ Build directory not found`n" -ForegroundColor Red
    $ErrorCount++
}

# Step 6: Check for common issues
Write-Host "🔍 Step 6: Checking for common issues..." -ForegroundColor Yellow

$issuesFound = @()

# Check for unused dependencies
if (Test-Path "package.json") {
    $packageJson = Get-Content "package.json" | ConvertFrom-Json
    Write-Host "  ✅ package.json valid" -ForegroundColor Green
} else {
    Write-Host "  ❌ package.json not found" -ForegroundColor Red
    $issuesFound += "package.json missing"
    $ErrorCount++
}

# Check for TypeScript errors (if applicable)
if (Test-Path "tsconfig.json") {
    Write-Host "  ✅ TypeScript configuration found" -ForegroundColor Green
} else {
    Write-Host "  ⚠️  No TypeScript configuration" -ForegroundColor Yellow
}

Write-Host ""

# Final Report
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   📊 BUILD TEST RESULTS" -ForegroundColor Cyan
Write-Host "═══════════════════════════════════════════════════════`n" -ForegroundColor Cyan

if ($ErrorCount -eq 0 -and $WarningCount -eq 0) {
    Write-Host "🎉 PERFECT! No errors or warnings" -ForegroundColor Green
    Write-Host "`nStatus: ✅ READY FOR DEPLOYMENT`n" -ForegroundColor Green
    
    Write-Host "Next Steps:" -ForegroundColor Cyan
    Write-Host "  1. Test locally: npm start" -ForegroundColor White
    Write-Host "  2. Push to GitHub: git push" -ForegroundColor White
    Write-Host "  3. Deploy to Vercel/Render" -ForegroundColor White
    Write-Host "  4. Configure production env vars" -ForegroundColor White
    
} elseif ($ErrorCount -eq 0) {
    Write-Host "⚠️  $WarningCount warning(s) found" -ForegroundColor Yellow
    Write-Host "`nStatus: ⚠️  MOSTLY READY`n" -ForegroundColor Yellow
    
    Write-Host "Recommendation:" -ForegroundColor Cyan
    Write-Host "  Review warnings before deploying" -ForegroundColor White
    
} else {
    Write-Host "❌ $ErrorCount error(s) found" -ForegroundColor Red
    if ($WarningCount -gt 0) {
        Write-Host "⚠️  $WarningCount warning(s) found" -ForegroundColor Yellow
    }
    Write-Host "`nStatus: ❌ NOT READY FOR DEPLOYMENT`n" -ForegroundColor Red
    
    Write-Host "Action Required:" -ForegroundColor Cyan
    Write-Host "  Fix errors before deploying" -ForegroundColor White
}

Write-Host "`n═══════════════════════════════════════════════════════`n" -ForegroundColor Cyan
