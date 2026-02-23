const { exec } = require("child_process");

function changeTaskbarVisibility(param) {
    return new Promise((resolve, reject) => {
        exec(
            `powershell -File "./TaskbarVisibility.ps1" ${param}`,
            (error, stdout, stderr) => {
                if (error) {
                    reject(error);
                    return;
                }
                if (stderr) {
                    reject(new Error(stderr));
                    return;
                }
                resolve(stdout.trim());
            }
        );
    });
}

module.exports = {
    changeTaskbarVisibility
}
