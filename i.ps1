$ErrorActionPreference = 'Stop'
$dir = 'C:\SCO'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$script = Join-Path $dir 'sco-auto-return.ps1'

# Stop any previously running sco-auto-return.ps1 process so old 30s timer does not stay active
Get-CimInstance Win32_Process -Filter "Name = 'powershell.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -like '*sco-auto-return.ps1*' -and $_.ProcessId -ne $PID } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }

Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/pets1111111/suusad-sco-theme/main/sco-auto-return.ps1' -OutFile $script -UseBasicParsing
Unblock-File -Path $script -ErrorAction SilentlyContinue
$lnkPath = Join-Path ([Environment]::GetFolderPath('Startup')) 'SCO-automaat.lnk'
$ws = New-Object -ComObject WScript.Shell
$sc = $ws.CreateShortcut($lnkPath)
$sc.TargetPath = 'powershell.exe'
$sc.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`""
$sc.Save()
Write-Host 'VALMIS! SCO 60 sek (1 min) automaat on nuud paigaldatud ja kaib!' -ForegroundColor Green
Start-Process -FilePath 'powershell.exe' -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-WindowStyle','Hidden','-File',$script)
