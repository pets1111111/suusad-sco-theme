# SUUSAD.EE Iseteeninduskassa - 60 sek (1 min) automaatne tagasitoomine (v4)
# Leiab SCO ka siis, kui teine Chrome'i vaheleht vms aken on ette jäetud!

$ErrorActionPreference = 'Continue'
$IdleSeconds = 60
$CheckIntervalSeconds = 2
$ScoUrl = 'https://sco.erply.com/#/app'
$ChromePath = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
if (-not (Test-Path $ChromePath)) {
    $ChromePath = 'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe'
}

Write-Host 'SUUSAD.EE SCO automaat TOOTAB! (60 sek / 1 min paus -> toob SCO ette)' -ForegroundColor Green

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;

public static class KioskWin32 {
    [StructLayout(LayoutKind.Sequential)]
    public struct LASTINPUTINFO {
        public uint cbSize;
        public uint dwTime;
    }

    [StructLayout(LayoutKind.Sequential)]
    public struct RECT {
        public int Left;
        public int Top;
        public int Right;
        public int Bottom;
    }

    [DllImport("user32.dll")]
    public static extern bool GetLastInputInfo(ref LASTINPUTINFO plii);

    [DllImport("user32.dll")]
    public static extern IntPtr GetForegroundWindow();

    [DllImport("user32.dll")]
    public static extern bool SetForegroundWindow(IntPtr hWnd);

    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

    [DllImport("user32.dll")]
    public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);

    [DllImport("user32.dll")]
    public static extern int GetSystemMetrics(int nIndex);

    public static uint GetIdleMilliseconds() {
        LASTINPUTINFO lii = new LASTINPUTINFO();
        lii.cbSize = (uint)Marshal.SizeOf(typeof(LASTINPUTINFO));
        if (!GetLastInputInfo(ref lii)) return 0;
        return unchecked((uint)Environment.TickCount - lii.dwTime);
    }

    public static bool IsFullScreen(IntPtr hWnd) {
        RECT r;
        if (!GetWindowRect(hWnd, out r)) return false;
        int w = GetSystemMetrics(0);
        int h = GetSystemMetrics(1);
        return (r.Right - r.Left) >= (w - 4) && (r.Bottom - r.Top) >= (h - 4);
    }
}
"@

$wshell = New-Object -ComObject WScript.Shell
$alreadyTriggered = $false

function Get-ScoWindow {
    Get-Process -Name 'chrome' -ErrorAction SilentlyContinue |
        Where-Object { $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match '^SCO\b|SCO - Google Chrome' } |
        Select-Object -First 1
}

function Get-AnyChromeWindow {
    Get-Process -Name 'chrome' -ErrorAction SilentlyContinue |
        Where-Object { $_.MainWindowHandle -ne 0 -and -not [string]::IsNullOrWhiteSpace($_.MainWindowTitle) } |
        Select-Object -First 1
}

function Focus-Window($proc) {
    $hwnd = $proc.MainWindowHandle
    [KioskWin32]::ShowWindow($hwnd, 9) | Out-Null   # SW_RESTORE
    [KioskWin32]::SetForegroundWindow($hwnd) | Out-Null
    Start-Sleep -Milliseconds 350
    return $hwnd
}

function Start-ScoKiosk {
    Write-Host "$(Get-Date -Format 'HH:mm:ss') Avan SCO uues aknas..." -ForegroundColor Cyan
    if (Test-Path $ChromePath) {
        Start-Process -FilePath $ChromePath -ArgumentList @(
            '--kiosk',
            $ScoUrl,
            '--new-window',
            '--no-first-run'
        )
    } else {
        Start-Process $ScoUrl
    }
}

while ($true) {
    Start-Sleep -Seconds $CheckIntervalSeconds
    $idleSec = [Math]::Floor([KioskWin32]::GetIdleMilliseconds() / 1000)

    if ($idleSec -lt $IdleSeconds) {
        $alreadyTriggered = $false
        continue
    }

    if ($alreadyTriggered) { continue }

    Write-Host "$(Get-Date -Format 'HH:mm:ss') 60 sek tais! Toon SCO ette..." -ForegroundColor Yellow

    # 1. Dedicated SCO window
    $sco = Get-ScoWindow
    if ($null -ne $sco) {
        $hwnd = Focus-Window $sco
        if (-not [KioskWin32]::IsFullScreen($hwnd)) {
            $wshell.SendKeys('{F11}')
        }
        $alreadyTriggered = $true
        continue
    }

    # 2. Chrome open with another tab -> bring forward & press Ctrl+1
    $chrome = Get-AnyChromeWindow
    if ($null -ne $chrome) {
        $hwnd = Focus-Window $chrome
        $wshell.SendKeys('^1')
        Start-Sleep -Milliseconds 400
        $scoAfter = Get-ScoWindow
        if ($null -ne $scoAfter) {
            if (-not [KioskWin32]::IsFullScreen($scoAfter.MainWindowHandle)) {
                $wshell.SendKeys('{F11}')
            }
            $alreadyTriggered = $true
            continue
        }
    }

    # 3. Fallback: open SCO fresh in kiosk mode
    Start-ScoKiosk
    $alreadyTriggered = $true
}
