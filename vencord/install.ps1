# Installs or removes Discord IL for the Discord desktop app (builds Vencord with the plugin).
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
# A Discord edition is patched when its newest app folder holds the original _app.asar.
function Test-Patched { param($name)
    $app = Get-ChildItem "$env:LOCALAPPDATA\$name" -Directory -Filter 'app-*' -ErrorAction SilentlyContinue | Sort-Object LastWriteTime | Select-Object -Last 1
    return [bool]($app -and (Test-Path (Join-Path $app.FullName 'resources\_app.asar')))
}
# Gives the logo only to shortcuts of patched editions and restores the others.
function Set-Icons { param($ico)
    $shell = New-Object -ComObject WScript.Shell
    $places = @('Desktop', 'CommonDesktopDirectory', 'Programs', 'CommonPrograms' | ForEach-Object { [Environment]::GetFolderPath($_) })
    $places += "$env:APPDATA\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar"
    $links = @(Get-ChildItem $places -Recurse -Filter '*.lnk' -ErrorAction SilentlyContinue)
    foreach ($name in 'Discord', 'DiscordPTB', 'DiscordCanary') {
        $patched = $ico -and (Test-Patched $name)
        foreach ($file in $links) {
            $link = $shell.CreateShortcut($file.FullName)
            if ("$($link.TargetPath) $($link.Arguments)" -notmatch "\\$name\\|$name\.exe") { continue }
            try {
                if ($patched) { $link.IconLocation = "$ico,0"; $link.Save(); Write-Host "Logo set: $($file.Name)" }
                elseif ($link.IconLocation -like '*discord-il.ico*') { $link.IconLocation = "$env:LOCALAPPDATA\$name\app.ico,0"; $link.Save(); Write-Host "Icon restored: $($file.Name)" }
            } catch { Write-Host "No permission for $($file.Name)" -ForegroundColor Yellow }
        }
    }
    & ie4uinit.exe -show
}

$repo = Split-Path $PSScriptRoot -Parent
$vencord = Join-Path $HOME 'Vencord-DiscordIL'
$dir = Join-Path $env:LOCALAPPDATA 'DiscordIL'

Write-Host ''
Write-Host '  Discord IL'
Write-Host '  1 = Install or update'
Write-Host '  2 = Remove'
$choice = Read-Host 'Type 1 or 2 and press Enter'

if ($choice -eq '2') {
    if (-not (Test-Path $vencord)) { throw 'Discord IL was not installed by this installer.' }
    Write-Host 'Close Discord, then choose the edition to remove it from.'
    Set-Location $vencord
    Run 'pnpm uninject'
    Set-Icons $null
    if (Test-Path $dir) { Remove-Item $dir -Recurse -Force }
    Write-Host 'Discord IL was removed.' -ForegroundColor Green
    return
}
if ($choice -ne '1') { Write-Host 'Nothing was changed.'; return }

Need git 'Git.Git'
Need node 'OpenJS.NodeJS.LTS'
if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) { Run 'npm install -g pnpm'; Update-Path }
if (-not (Test-Path $vencord)) { Run "git clone https://github.com/Vendicated/Vencord `"$vencord`"" }
$plugin = Join-Path $vencord 'src\userplugins\discordILPlus'
New-Item -ItemType Directory -Force $plugin | Out-Null
Copy-Item (Join-Path $PSScriptRoot 'discordILPlus\index.ts') $plugin -Force
foreach ($file in 'extra.js', 'extra2.js', 'fix.js', 'list.js', 'instant.js', 'content.js', 'settings.js', 'branding.js') {
    Copy-Item (Join-Path $repo "extension\$file") $plugin -Force
}
Set-Location $vencord
Run 'pnpm install'
Run 'pnpm build'
Run 'pnpm inject'

# Icons come after the injection, so only the edition you chose is changed.
try {
    $png = [IO.File]::ReadAllBytes((Join-Path $repo 'extension\icon128.png'))
    New-Item -ItemType Directory -Force $dir | Out-Null
    $ico = Join-Path $dir 'discord-il.ico'
    $header = [byte[]](0,0,1,0,1,0,128,128,0,0,1,0,32,0) + [BitConverter]::GetBytes([int]$png.Length) + [BitConverter]::GetBytes([int]22)
    [IO.File]::WriteAllBytes($ico, [byte[]]($header + $png))
    Set-Icons $ico
} catch { Write-Host "Icon was not changed: $_" -ForegroundColor Yellow }
Write-Host 'Done. Restart Discord, then enable DiscordILPlus in Vencord > Plugins.' -ForegroundColor Green
