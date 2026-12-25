# Lightweight Zero-Dependency Portfolio Verification Script
# Checks structure, HTML validity basics, projects.json sync, secrets, and local relative links.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$failures = New-Object System.Collections.Generic.List[string]
$passes = New-Object System.Collections.Generic.List[string]

function Add-Pass($msg) { $passes.Add("PASS: $msg") }
function Add-Fail($msg) { $failures.Add("FAIL: $msg") }

Write-Host ""
Write-Host "=== Portfolio Verification: $root ===" -ForegroundColor Cyan

# 1. Required root files
$requiredFiles = @(
  'index.html',
  'projects.json',
  'README.md',
  '.github/workflows/deploy-pages.yml',
  'AUTOMATION_RULES.md'
)
foreach ($rel in $requiredFiles) {
  $full = Join-Path $root $rel
  if (Test-Path -LiteralPath $full -PathType Leaf) {
    Add-Pass "Exists: $rel"
  } else {
    Add-Fail "Missing required file: $rel"
  }
}

# 2. Check for forbidden .env files
$envFiles = Get-ChildItem -Path $root -Recurse -Force -File | Where-Object {
  $_.FullName -notmatch '\\\.git\\' -and $_.Name -match '^\.env(\..+)?$'
}
if ($envFiles.Count -eq 0) {
  Add-Pass "No .env files found"
} else {
  foreach ($f in $envFiles) {
    Add-Fail "Forbidden env file detected: $($f.FullName)"
  }
}

# 3. Validate projects.json and match folders under projects/
$projectsJsonPath = Join-Path $root 'projects.json'
$catalogFolders = New-Object System.Collections.Generic.HashSet[string]([StringComparer]::OrdinalIgnoreCase)

if (Test-Path -LiteralPath $projectsJsonPath -PathType Leaf) {
  try {
    $rawJson = Get-Content -LiteralPath $projectsJsonPath -Raw -Encoding UTF8
    $parsed = $rawJson | ConvertFrom-Json
    # Ensure array handling even when 1 item exists
    $projects = @($parsed)
    Add-Pass "projects.json is valid JSON ($($projects.Count) project(s))"

    $requiredKeys = @('title', 'slug', 'date', 'category', 'summary', 'tech', 'folder', 'liveUrl')
    foreach ($p in $projects) {
      $label = if ($p.slug) { $p.slug } else { '<unknown>' }
      foreach ($k in $requiredKeys) {
        if (-not $p.PSObject.Properties[$k] -or [string]::IsNullOrWhiteSpace([string]$p.$k)) {
          Add-Fail "projects.json entry '$label' missing or empty field '$k'"
        }
      }

      if ($p.date -and ($p.date -notmatch '^\d{4}-\d{2}-\d{2}$')) {
        Add-Fail "projects.json entry '$label' has invalid date format '$($p.date)' (expected YYYY-MM-DD)"
      }

      $normFolder = ($p.folder -replace '\\', '/').Trim('/')
      [void]$catalogFolders.Add($normFolder)

      $projectDir = Join-Path $root $normFolder
      if (-not (Test-Path -LiteralPath $projectDir -PathType Container)) {
        Add-Fail "projects.json entry '$label' points to missing folder: $normFolder"
      } else {
        $pHtml = Join-Path $projectDir 'index.html'
        $pReadme = Join-Path $projectDir 'README.md'
        if (Test-Path -LiteralPath $pHtml -PathType Leaf) {
          Add-Pass "Project folder & index.html verified: $normFolder"
        } else {
          Add-Fail "Missing index.html in project folder: $normFolder"
        }
        if (Test-Path -LiteralPath $pReadme -PathType Leaf) {
          Add-Pass "Project README.md verified: $normFolder"
        } else {
          Add-Fail "Missing README.md in project folder: $normFolder"
        }
      }
    }

    # Check for orphan folders in projects/
    $projectsRoot = Join-Path $root 'projects'
    if (Test-Path -LiteralPath $projectsRoot -PathType Container) {
      $dirs = Get-ChildItem -Path $projectsRoot -Directory
      foreach ($d in $dirs) {
        $relDir = "projects/$($d.Name)"
        if (-not $catalogFolders.Contains($relDir)) {
          Add-Fail "Orphan folder in projects/ not listed in projects.json: $relDir"
        }
      }
    }
  } catch {
    Add-Fail "projects.json parse error: $($_.Exception.Message)"
  }
}

# 4. Validate all HTML files + local relative links + root index.html integration
$htmlFiles = Get-ChildItem -Path $root -Recurse -File -Filter '*.html' | Where-Object {
  $_.FullName -notmatch '\\\.git\\'
}
if ($htmlFiles.Count -eq 0) {
  Add-Fail "No HTML files found"
}

foreach ($hf in $htmlFiles) {
  $content = Get-Content -LiteralPath $hf.FullName -Raw -Encoding UTF8
  $relPath = $hf.FullName.Substring($root.Length + 1) -replace '\\', '/'

  if ($content -match '(?i)<!DOCTYPE\s+html>') {
    Add-Pass "DOCTYPE present: $relPath"
  } else {
    Add-Fail "Missing <!DOCTYPE html> in $relPath"
  }

  if ($content -match '(?is)<title>\s*[^<]+?\s*</title>') {
    Add-Pass "<title> present: $relPath"
  } else {
    Add-Fail "Missing or empty <title> in $relPath"
  }

  if ($content -match '(?is)<meta[^>]+name\s*=\s*["'']viewport["''][^>]*>') {
    Add-Pass "Viewport meta present: $relPath"
  } else {
    Add-Fail "Missing responsive viewport meta in $relPath"
  }

  # Check local relative href/src attributes (skip template literals with ${)
  $attrMatches = [regex]::Matches($content, '(?is)\b(?:href|src)\s*=\s*["'']([^"'']+)["'']')
  foreach ($m in $attrMatches) {
    $target = $m.Groups[1].Value.Trim()
    if (
      [string]::IsNullOrWhiteSpace($target) -or
      $target.StartsWith('#') -or
      $target.StartsWith('http://') -or
      $target.StartsWith('https://') -or
      $target.StartsWith('mailto:') -or
      $target.StartsWith('tel:') -or
      $target.StartsWith('data:') -or
      $target.StartsWith('javascript:') -or
      $target.Contains('${')
    ) {
      continue
    }
    $cleanTarget = ($target -split '[?#]')[0]
    if ([string]::IsNullOrWhiteSpace($cleanTarget)) { continue }
    $resolved = Join-Path $hf.DirectoryName $cleanTarget
    if (-not (Test-Path -LiteralPath $resolved)) {
      Add-Fail "Broken relative link '$target' in $relPath"
    }
  }
}

# Verify root index.html references and fetches projects.json
$rootIndexPath = Join-Path $root 'index.html'
if (Test-Path -LiteralPath $rootIndexPath -PathType Leaf) {
  $rootHtml = Get-Content -LiteralPath $rootIndexPath -Raw -Encoding UTF8
  if ($rootHtml -match "fetch\(\s*['""]\./projects\.json['""]" -or $rootHtml -match "fetch\(\s*['""]projects\.json['""]") {
    Add-Pass "Root index.html fetches projects.json"
  } else {
    Add-Fail "Root index.html does not appear to fetch projects.json"
  }
}

# 5. Lightweight secret scan across all text files (excluding .git and verify.ps1 itself)
$secretPatterns = @(
  'sk-[A-Za-z0-9]{20,}',
  'ghp_[A-Za-z0-9]{30,}',
  'github_pat_[A-Za-z0-9_]{20,}',
  'AIza[0-9A-Za-z\-_]{35}',
  'AKIA[0-9A-Z]{16}',
  'xox[baprs]-[0-9A-Za-z\-]{10,}',
  '(?i)(api_key|secret_key|private_key)\s*[:=]\s*["''][^"'']{8,}["'']'
)

$scanFiles = Get-ChildItem -Path $root -Recurse -File | Where-Object {
  $_.FullName -notmatch '\\\.git\\' -and
  $_.FullName -ne $PSCommandPath -and
  $_.Extension -in @('.html', '.js', '.json', '.md', '.yml', '.yaml', '.css', '.txt')
}

$secretFound = $false
foreach ($sf in $scanFiles) {
  $text = Get-Content -LiteralPath $sf.FullName -Raw -Encoding UTF8
  $relSf = $sf.FullName.Substring($root.Length + 1) -replace '\\', '/'
  foreach ($pat in $secretPatterns) {
    if ([regex]::IsMatch($text, $pat)) {
      Add-Fail "Potential secret pattern ($pat) found in $relSf"
      $secretFound = $true
    }
  }
}
if (-not $secretFound) {
  Add-Pass "No hardcoded API keys or secret patterns detected"
}

# Summary
Write-Host ""
foreach ($p in $passes) { Write-Host "  $p" -ForegroundColor Green }
foreach ($f in $failures) { Write-Host "  $f" -ForegroundColor Red }
Write-Host ""
Write-Host "Summary: $($passes.Count) passed, $($failures.Count) failed" -ForegroundColor $(if ($failures.Count -eq 0) { 'Green' } else { 'Red' })

if ($failures.Count -gt 0) {
  exit 1
}
exit 0
