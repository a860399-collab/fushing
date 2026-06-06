param(
    [string]$Root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
)

$errors = New-Object System.Collections.Generic.List[string]

$requiredFiles = @(
    "index.html",
    "en.html",
    "sitemap.xml",
    ".nojekyll",
    "README.md"
)

foreach ($file in $requiredFiles) {
    $path = Join-Path $Root $file
    if (-not (Test-Path $path)) {
        $errors.Add("Missing $file")
    }
}

$assetsPath = Join-Path $Root "assets"
if (-not (Test-Path $assetsPath)) {
    $errors.Add("Missing assets directory")
}

$indexPath = Join-Path $Root "index.html"
if (Test-Path $indexPath) {
    $index = Get-Content $indexPath -Raw -Encoding UTF8
    if ($index -notmatch "<title>") {
        $errors.Add("index.html should include a title")
    }
    if ($index -notmatch "福盛|Fusheng|FUSHENG") {
        $errors.Add("index.html should mention the Fusheng brand")
    }
}

$readmePath = Join-Path $Root "README.md"
if (Test-Path $readmePath) {
    $readme = Get-Content $readmePath -Raw -Encoding UTF8
    if ($readme -notmatch "GitHub Pages") {
        $errors.Add("README.md should include GitHub Pages deployment steps")
    }
}

if ($errors.Count -gt 0) {
    $errors | ForEach-Object { Write-Error $_ }
    exit 1
}

Write-Host "GitHub Pages site checks passed."
