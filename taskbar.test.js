const {changeTaskbarVisibility} = require('./taskbar.js')

function test() {
    setTimeout(async () => {
        console.log(await changeTaskbarVisibility('hide'))
        console.log(111)
    }, 5000)
    setTimeout(async () => {
        console.log(await changeTaskbarVisibility('show'))
        console.log(222)
    }, 10000)
}

test()
