const { spawn } = require("child_process");

const ps1Path = "overlay.ps1"
let overlayProcess = null;

function startOverlay() {
    return new Promise((resolve) => {
        if (overlayProcess) {
            console.log("Overlay is already running.");
            resolve()
            return;
        }
        overlayProcess = spawn("powershell.exe", [
            // "-ExecutionPolicy", "Bypass",
            "-File", ps1Path
        ], {
            windowsHide: true
        });
        console.log("Overlay PID:", overlayProcess.pid);
        overlayProcess.stdout.on("data", data => {
            const text = data.toString().trim(); 
            console.log(`[overlay stdout] '${text}'`);
            if (text.includes("OVERLAY_READY")) {
                resolve("ready");
            }
        });
        overlayProcess.stderr.on("data", data => {
            console.error("[overlay stderr]", data.toString());
        });
        overlayProcess.on("exit", code => {
            console.log(`Overlay exited with code ${code}`);
            overlayProcess = null;
        });
        console.log("Overlay started.");
    })
}

function stopOverlay() {
    if (!overlayProcess) {
        console.log("Overlay is not running.");
        return;
    }
    console.log("Stopping overlay...");
    overlayProcess.kill("SIGTERM");
    overlayProcess = null;
}

module.exports = {
    startOverlay,
    stopOverlay
};
