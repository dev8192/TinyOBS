Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

# Write-Output $PID
Write-Host "OVERLAY_PID=$PID"

Add-Type @"
using System;
using System.Runtime.InteropServices;

public class NativeMethods {
    [DllImport("user32.dll")]
    public static extern int SetWindowLong(IntPtr hWnd, int nIndex, int dwNewLong);

    [DllImport("user32.dll")]
    public static extern int GetWindowLong(IntPtr hWnd, int nIndex);

    [DllImport("user32.dll")]
    public static extern bool SetWindowPos(
        IntPtr hWnd,
        IntPtr hWndInsertAfter,
        int X, int Y, int cx, int cy, 
        uint uFlags
    );

    public static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);

    //  SWP - Set Window Position
    public const uint SWP_NOSIZE = 0x0001;
    public const uint SWP_NOMOVE = 0x0002;
    public const uint SWP_NOACTIVATE = 0x0010;
    public const uint SWP_SHOWWINDOW = 0x0040;
}
"@

$form = New-Object System.Windows.Forms.Form
$form.FormBorderStyle = 'None'
$form.WindowState = 'Maximized'
$form.ShowInTaskbar = $false
$form.TopMost = $true

$form.BackColor = [System.Drawing.Color]::Black
$form.Opacity = 0.01

# $form.BackColor = [System.Drawing.Color]::Red
# $form.Opacity = 0.1

$form.Add_Shown({
    $hwnd = $form.Handle

    $WS_EX_TRANSPARENT = 0x20
    $WS_EX_LAYERED = 0x80000
    $WS_EX_NOACTIVATE = 0x8000000
    $WS_EX_TOOLWINDOW = 0x80

    $style = [NativeMethods]::GetWindowLong($hwnd, -20)
    $newStyle = (
        $style -bor 
        $WS_EX_TRANSPARENT -bor 
        $WS_EX_LAYERED -bor 
        $WS_EX_NOACTIVATE -bor 
        $WS_EX_TOOLWINDOW
    )
    [NativeMethods]::SetWindowLong($hwnd, -20, $newStyle)

    [NativeMethods]::SetWindowPos(
        $hwnd,
        [NativeMethods]::HWND_TOPMOST,
        0, 0, 0, 0,
        [NativeMethods]::SWP_NOMOVE -bor 
        [NativeMethods]::SWP_NOSIZE -bor 
        [NativeMethods]::SWP_NOACTIVATE -bor 
        [NativeMethods]::SWP_SHOWWINDOW
    )
    Write-Host "OVERLAY_READY"
    [Console]::Out.Flush()
})

$form.ShowDialog()
