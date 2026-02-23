<#
This script hides or shows the Windows taskbar.

Usage:
    .\TaskbarVisibility.ps1 hide
    .\TaskbarVisibility.ps1 show

Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
#>

param(
    [ValidateSet("hide","show")]
    [string]$action
)

Add-Type @"
using System;
using System.Runtime.InteropServices;
public class TB {
  [DllImport("user32.dll")] public static extern IntPtr FindWindow(string cls, string win);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
}
"@

$h = [TB]::FindWindow("Shell_TrayWnd", $null)

if ($action -eq "hide") {
    [TB]::ShowWindow($h, 0)   # SW_HIDE
    Write-Output "Taskbar hidden"
}
elseif ($action -eq "show") {
    [TB]::ShowWindow($h, 5)   # SW_SHOW
    Write-Output "Taskbar shown"
}
