/*
& "C:/ffmpeg/bin/ffmpeg.exe" `
    -f gdigrab -framerate 30 -offset_x 0 -offset_y 0 -video_size 1920x1080 -i desktop `
    -f dshow -i audio='Microphone (USB PnP Audio Device)' `
    -vcodec libx264 -preset veryfast -pix_fmt yuv420p `
    -acodec aac -b:a 160k `
    output.mp4

& "C:/ffmpeg/bin/ffmpeg.exe" -list_devices true -f dshow -i dummy
*/

const { spawn } = require("child_process")

let ffmpegProcess = null

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

function startRecording(outputFile) {
    return new Promise(async (resolve) => {
        await sleep(3000)
        ffmpegProcess = spawn("C:/ffmpeg/bin/ffmpeg.exe", [
            "-y",
            "-hide_banner",
            "-v", "warning",
            "-f", "gdigrab",
            "-framerate", "30",
            "-offset_x", "0",
            "-offset_y", "0",
            "-video_size", "1920x1080",
            "-i", "desktop",
            "-f", "dshow",
            "-i", "audio=Microphone (USB PnP Audio Device)",
            "-acodec", "aac",
            "-b:a", "160k",
            "-vcodec", "libx264",
            "-preset", "veryfast",
            "-pix_fmt", "yuv420p",
            outputFile
        ])
        console.log("Starting recording...")
        ffmpegProcess.stderr.once("data", (data) => {
            console.log("FFmpeg:", data.toString())
            resolve()
            ffmpegProcess.stderr.on("data", (data) => {
                console.log("FFmpeg:", data.toString())
            })
        })
    })
}

function stopRecording() {
    return new Promise(resolve => {
        console.log("Stopping recording...")
        ffmpegProcess.on("close", (code) => {
            console.log("FFmpeg exited with code", code)
            resolve()
        })
        ffmpegProcess.stdin.write("q")
        ffmpegProcess = null
    })
}

module.exports = {
    startRecording,
    stopRecording,
}
