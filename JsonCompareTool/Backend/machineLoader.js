const fs = require("fs");

const { VM_ROOT } = require("./config");

function getMachines() {

    return fs.readdirSync(VM_ROOT)

        .filter(item => {

            const fullPath = VM_ROOT + "\\" + item;

            return fs.statSync(fullPath).isDirectory();

        })

        .sort();

}

module.exports = {

    getMachines

};