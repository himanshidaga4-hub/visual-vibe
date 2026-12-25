# =============================================================================
# Visual Vibe — Deploy Directly to Your Pre-Configured Vercel Project!
# Project: visual-vibe (prj_aGZzRtGRvFfm3QQpH7OtHNgcHOgH)
# Already connected: Vercel Blob storage + ADMIN_USER + ADMIN_PASSWORD + SESSION_SECRET
# =============================================================================

$ErrorActionPreference = "Stop"

Set-Location "E:\visual-vibe-website\visual-vibe"

Write-Host "Deploying Visual Vibe to Vercel (production)..." -ForegroundColor Cyan
npx --yes vercel --prod --yes
if ($LASTEXITCODE -ne 0) {
    Write-Host "`n[ERROR] Deploy stopped. Run 'npx --yes vercel login' first, then re-run this script." -ForegroundColor Red
    exit $LASTEXITCODE
}

Write-Host "`nDONE! Check your live URL above:" -ForegroundColor Green
Write-Host "  Health Check: https://YOUR-APP.vercel.app/api/health" -ForegroundColor White
Write-Host "  Admin Panel:  https://YOUR-APP.vercel.app/admin" -ForegroundColor White
Write-Host "`nOPTIONAL (for saving Enquiries/Feedback permanently across serverless restarts):" -ForegroundColor Yellow
Write-Host "  In Vercel Dashboard -> visual-vibe -> Storage -> Connect Upstash Redis (free plan), then Redeploy once." -ForegroundColor White
