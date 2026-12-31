# Builds Vencord with Discord IL and installs it. Installs Git and Node.js if they are missing.
$ErrorActionPreference = 'Stop'
function Run { param($cmd) Invoke-Expression $cmd; if ($LASTEXITCODE) { throw "Failed: $cmd" } }
function Update-Path { $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User') + ";$env:APPDATA\npm" }
function Need { param($tool, $id)
    if (Get-Command $tool -ErrorAction SilentlyContinue) { return }
    if (-not (Get-Command winget -ErrorAction SilentlyContinue)) { throw "Please install $tool and run this again." }
    Write-Host "Installing $tool..."
    Run "winget install --id $id -e --accept-source-agreements --accept-package-agreements"
    Update-Path
}
Need git 'Git.Git'
Need node 'OpenJS.NodeJS.LTS'
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) { Run 'npm install -g pnpm'; Update-Path }

$repo = Split-Path $PSScriptRoot -Parent
$vencord = Join-Path $HOME 'Vencord-DiscordIL'
if (-not (Test-Path $vencord)) { Run "git clone https://github.com/Vendicated/Vencord `"$vencord`"" }
$plugin = Join-Path $vencord 'src\userplugins\discordILPlus'
New-Item -ItemType Directory -Force $plugin | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'discordILPlus\index.ts') $plugin -Force
foreach ($file in 'extra.js', 'extra2.js', 'instant.js', 'content.js', 'settings.js', 'branding.js') {
    Copy-Item (Join-Path $repo "extension\$file") $plugin -Force
}
Set-Location $vencord
Run 'pnpm install'
Run 'pnpm build'
Run 'pnpm inject'
Write-Host 'Done. Restart Discord, then enable DiscordILPlus in Vencord > Plugins.' -ForegroundColor Green
