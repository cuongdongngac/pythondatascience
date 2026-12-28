# Tạo dự án sách mới từ khung mẫu này.
# Cách dùng (chạy từ thư mục CHA của _TEMPLATE):
#   .\_TEMPLATE\NEW-BOOK.ps1 -DestDir "D:\AI Books\Ten-Sach-Moi" -BookSlug "ten-sach-moi"
param(
  [Parameter(Mandatory = $true)][string]$DestDir,
  [string]$BookSlug = "sach-moi"
)

$ErrorActionPreference = 'Stop'
$templateDir = $PSScriptRoot

function Write-Utf8NoBom([string]$Path, [string]$Content) {
  # Set-Content -Encoding UTF8 tren PowerShell 5.1 ghi kem BOM lam hong JSON,
  # nen ghi truc tiep bang .NET UTF8 khong BOM.
  [System.IO.File]::WriteAllText($Path, $Content, (New-Object System.Text.UTF8Encoding $false))
}

if (Test-Path $DestDir) { throw "Thu muc dich da ton tai: $DestDir" }
New-Item -ItemType Directory -Force $DestDir | Out-Null

# 1. Copy toàn bộ khung mẫu (trừ chính script này thì vẫn copy, không sao)
Copy-Item -Recurse -Force (Join-Path $templateDir '*') $DestDir

# 2. Materialize file TEMPLATE -> file thật (JSON thì lược dòng chú thích //)
$pairs = @(
  @('site\.vitepress\config.TEMPLATE.mts', 'site\.vitepress\config.mts', $false),
  @('site\.vitepress\data\chapters.TEMPLATE.json', 'site\.vitepress\data\chapters.json', $true),
  @('_work\book-map.TEMPLATE.json', '_work\book-map.json', $true),
  @('site\index.TEMPLATE.md', 'site\index.md', $false),
  @('site\public\manifest.TEMPLATE.webmanifest', 'site\public\manifest.webmanifest', $false),
  @('site\public\sw.TEMPLATE.js', 'site\public\sw.js', $false)
)
$refDir = Join-Path $DestDir '_work\_template-ref'
New-Item -ItemType Directory -Force $refDir | Out-Null
foreach ($p in $pairs) {
  $src = Join-Path $DestDir $p[0]
  $dst = Join-Path $DestDir $p[1]
  $content = Get-Content $src -Raw -Encoding UTF8
  if ($p[2]) { $content = ($content -split "`r?`n" | Where-Object { $_ -notmatch '^\s*//' }) -join "`n" }
  Write-Utf8NoBom $dst $content
  Move-Item -Force $src (Join-Path $refDir (Split-Path $src -Leaf))
}

# 3. Điền tên gói npm
foreach ($f in @('package.json', 'site\package.json')) {
  $fp = Join-Path $DestDir $f
  Write-Utf8NoBom $fp ((Get-Content $fp -Raw -Encoding UTF8).Replace('{{TEN-GOI}}', $BookSlug))
}

Write-Host ""
Write-Host "XONG! Du an moi tai: $DestDir" -ForegroundColor Green
Write-Host "Buoc tiep theo:"
Write-Host "  1. Copy file PDF sach vao: $DestDir\source-pdf\"
Write-Host "  2. Mo thu muc du an bang AI coding, dan toan bo file PROMPT-CHO-AI.md"
Write-Host "  3. AI se doc BILINGUAL_BOOK_RULE.md va lam tu A-Z (quét PDF -> trich text/hinh -> dich -> build)"
