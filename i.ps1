$ErrorActionPreference = 'Stop'
$dir = 'C:\SCO'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$script = Join-Path $dir 'sco-auto-return.ps1'
Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/pets1111111/suusad-sco-theme/main/sco-auto-return.ps1' -OutFile $script -UseBasicParsing
Unblock-File -Path $script -ErrorAction SilentlyContinue
$lnkPath = Join-Path ([Environment]::GetFolderPath('Startup')) 'SCO-automaat.lnk'
$ws = New-Object -ComObject WScript.Shell
$sc = $ws.CreateShortcut($lnkPath)
$sc.TargetPath = 'powershell.exe'
$sc.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$script`""
$sc.Save()
Write-Host 'VALMIS! SCO 30s automaat on nuud paigaldatud ja kaivitub alati ka parast restarti!' -ForegroundColor Green
Start-Process -FilePath 'powershell.exe' -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-WindowStyle','Hidden','-File',$script)
