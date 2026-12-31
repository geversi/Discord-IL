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
$repo = Split-Path $PSScriptRoot -Parent

# Change the icon of every Discord shortcut. Done first, so a later error cannot skip it.
try {
    $png = [IO.File]::ReadAllBytes((Join-Path $repo 'extension\icon128.png'))
    $dir = Join-Path $env:LOCALAPPDATA 'DiscordIL'
    New-Item -ItemType Directory -Force $dir | Out-Null
    $ico = Join-Path $dir 'discord-il.ico'
    $header = [byte[]](0,0,1,0,1,0,128,128,0,0,1,0,32,0) + [BitConverter]::GetBytes([int]$png.Length) + [BitConverter]::GetBytes([int]22)
    [IO.File]::WriteAllBytes($ico, [byte[]]($header + $png))
    $shell = New-Object -ComObject WScript.Shell
    $places = 'Desktop', 'CommonDesktopDirectory', 'Programs', 'CommonPrograms' | ForEach-Object { [Environment]::GetFolderPath($_) }
    $places += "$env:APPDATA\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar"
    $count = 0
    Get-ChildItem $places -Recurse -Filter '*.lnk' -ErrorAction SilentlyContinue | ForEach-Object {
        $link = $shell.CreateShortcut($_.FullName)
        if ("$($link.TargetPath) $($link.Arguments)" -match 'Discord(\.exe|\\)') {
            try { $link.IconLocation = "$ico,0"; $link.Save(); $count++ } catch { Write-Host "No permission: $($_)" -ForegroundColor Yellow }
        }
    }
    Write-Host "Icon changed on $count shortcuts."
    & ie4uinit.exe -show
} catch { Write-Host "Icon was not changed: $_" -ForegroundColor Yellow }

Need git 'Git.Git'
Need node 'OpenJS.NodeJS.LTS'
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) { Run 'npm install -g pnpm'; Update-Path }

$vencord = Join-Path $HOME 'Vencord-DiscordIL'
if (-not (Test-Path $vencord)) { Run "git clone https://github.com/Vendicated/Vencord `"$vencord`"" }
$plugin = Join-Path $vencord 'src\userplugins\discordILPlus'
New-Item -ItemType Directory -Force $plugin | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'discordILPlus\index.ts') $plugin -Force
foreach ($file in 'extra.js', 'extra2.js', 'fix.js', 'instant.js', 'content.js', 'settings.js', 'branding.js') {
    Copy-Item (Join-Path $repo "extension\$file") $plugin -Force
}
Set-Location $vencord
Run 'pnpm install'
Run 'pnpm build'
Run 'pnpm inject'
Write-Host 'Done. Restart Discord, then enable DiscordILPlus in Vencord > Plugins.' -ForegroundColor Green
