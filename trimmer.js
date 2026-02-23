/*
& "C:/ffmpeg/bin/ffprobe.exe" video.mp4

& "C:/ffmpeg/bin/ffprobe.exe" `
    -v error `
    -show_entries format=duration `
    video.mp4

& "C:/ffmpeg/bin/ffprobe.exe" `
    -v error `
    -show_entries format=duration `
    -of csv=p=0 `
    video.mp4
*/

const { exec } = require("child_process")
const util = require("util")
const execAsync = util.promisify(exec)

const ffmpegExe = "C:/ffmpeg/bin/ffmpeg.exe"
const ffprobeExe = "C:/ffmpeg/bin/ffprobe.exe"

async function trimLastNSeconds(input, n) {
    const [inputPath, inputExt] = input.split('.')
    const output = `${inputPath}_trimmed.${inputExt}`
    try {
        const { stdout: durationStr } = await execAsync(
            `${ffprobeExe} -v error -show_entries format=duration -of csv=p=0 "${input}"`
        )
        const duration = parseFloat(durationStr.trim())
        if (isNaN(duration)) {
            throw new Error("Could not read video duration")
        }
        const newDuration = duration - n
        if (newDuration <= 0) {
            throw new Error("Trim amount is longer than the video")
        }
        await execAsync(
            `${ffmpegExe} -y -i "${input}" -t ${newDuration} -c copy "${output}"`
        )
        console.log(`Done! Saved trimmed video to: ${output}`)
    } catch (err) {
        console.error("Error:", err.message)
    }
}

module.exports = {
    trimLastNSeconds,
}
