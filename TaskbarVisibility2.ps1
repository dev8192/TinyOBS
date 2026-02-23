while ($true) {
    $h = (Get-Process -Name explorer -ErrorAction SilentlyContinue)
    if ($h) {
        $hwnd = [TB]::FindWindow("Shell_TrayWnd", $null)
        if ($hwnd -ne 0) { [void][TB]::ShowWindow($hwnd, 0) }
    }
    Start-Sleep -Milliseconds 200
}
