# Builds Vencord with Discord IL and installs it. Needs Git and Node.js.
$ErrorActionPreference = 'Stop'
function Run { param($cmd) Invoke-Expression $cmd; if ($LASTEXITCODE) { throw "Failed: $cmd" } }
foreach ($tool in 'git', 'node', 'npm') {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) { throw "$tool is not installed" }
}
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) { Run 'npm install -g pnpm' }

$repo = Split-Path $PSScriptRoot -Parent
$vencord = Join-Path $HOME 'Vencord-DiscordIL'
if (-not (Test-Path $vencord)) { Run "git clone https://github.com/Vendicated/Vencord `"$vencord`"" }
$plugin = Join-Path $vencord 'src\userplugins\discordILPlus'
New-Item -ItemType Directory -Force $plugin | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'discordILPlus\index.ts') $plugin -Force
foreach ($file in 'extra.js', 'instant.js', 'content.js', 'settings.js', 'branding.js') {
    Copy-Item (Join-Path $repo "extension\$file") $plugin -Force
}
Set-Location $vencord
Run 'pnpm install'
Run 'pnpm build'
Run 'pnpm inject'
Write-Host 'Done. Restart Discord, then enable DiscordILPlus in Vencord > Plugins.'
