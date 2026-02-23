const { startOverlay, stopOverlay } = require("./overlay");

async function test() {
    await startOverlay();
    console.log('setTimeout')
    setTimeout(() => {
        stopOverlay();
    }, 100000);
}

test()
