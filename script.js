const recorder = document.querySelector('.recorder')
const timeElem = recorder.querySelector('.time')
const toggleButton = recorder.querySelector('.toggle')
let intervalId = null
let startTime = null
function updateTime() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000)
    const hours = Math.floor(elapsed / 3600)
    const minutes = Math.floor((elapsed % 3600) / 60)
    const seconds = Math.floor(elapsed % 60)
    const hh = String(hours).padStart(2, '0')
    const mm = String(minutes).padStart(2, '0')
    const ss = String(seconds).padStart(2, '0')
    timeElem.textContent = `${hh}:${mm}:${ss}`
}
toggleButton.onclick = async () => {
    if (intervalId === null) {
        await fetch('http://localhost:8000/start_recording')
        toggleButton.textContent = 'Stop'
        startTime = Date.now()
        intervalId = setInterval(updateTime, 1000)
    } else {
        await fetch('http://localhost:8000/stop_recording')
        toggleButton.textContent = 'Start'
        timeElem.textContent = '00:00:00'
        startTime = null
        clearInterval(intervalId)
        intervalId = null
    }
}

const trimmer = document.querySelector('.trimmer')
const trimInput = trimmer.querySelector('input')
const trimButton = trimmer.querySelector('button')
trimButton.onclick = async () => {
    await fetch(`http://localhost:8000/trim_video`, {
        method: 'POST',
        body: trimInput.value
    })
}
