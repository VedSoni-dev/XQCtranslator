# Installs the xQc Translator skill for Claude Code and Codex (Windows PowerShell).
$src = Join-Path $PSScriptRoot "skills\xqc-translator"
foreach ($dest in @("$HOME\.claude\skills", "$HOME\.codex\skills")) {
  New-Item -ItemType Directory -Force $dest | Out-Null
  $target = Join-Path $dest "xqc-translator"
  if (Test-Path $target) { Remove-Item -Recurse -Force $target }
  Copy-Item -Recurse $src $target
  Write-Host "🧃 installed -> $target"
}
Write-Host "Done. Restart Claude Code / Codex, then yap at it."
