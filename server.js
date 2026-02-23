const http = require('http')
const fs = require('fs')
const {startRecording, stopRecording} = require('./recorder')
const {trimLastNSeconds} = require('./trimmer')
const { startOverlay, stopOverlay } = require("./overlay");

function sendFile(res, fileName, contentType) {
    fs.readFile(fileName, (err, data) => {
        if (err) throw err
        res.writeHead(200, {'Content-Type': contentType})
        res.end(data)
    })
}

const outputFolder = 'C:/yt'
let outputFile

const routes = {
    '/': (req, res) => {
        sendFile(res, 'index.html', 'text/html')
    },
    '/script.js': (req, res) => {
        sendFile(res, 'script.js', 'application/javascript')
    },
    '/start_recording': async (req, res) => {
        outputFile = `${outputFolder}/recording_${Date.now()}.mp4`
        await startOverlay()
        await startRecording(outputFile)
        res.end()
    },
    '/stop_recording': async (req, res) => {
        stopOverlay()
        await stopRecording()
        trimLastNSeconds(outputFile, 3)
        res.end()
    },
    '/trim_video': async (req, res) => {
        const payload = await readPayload(req)
        const duration = Number(payload)
        if (outputFile) {
            await trimLastNSeconds(outputFile, duration)
        }
        res.end()
    },
}

function readPayload(req) {
    return new Promise((resolve) => {
        let data = ''
        req.on('data', (chunk) => {
            data += chunk
        })
        req.on('end', () => {
            resolve(data)
        })
    })
}

const server = http.createServer((req, res) => {
    console.log(req.url)
    const handler = routes[req.url]
    if (handler) {
        handler(req, res)
    } else {
        res.end()
    }
})

server.listen(8000)
