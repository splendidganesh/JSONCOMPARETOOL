const path = require("path");

/*
==================================================
GET MACHINE INFORMATION
==================================================
*/

function getMachineDetails(machine) {

    const machineName = machine.trim();

    return {

        machine: machineName,

        database: machineName.toUpperCase() + "2016_CI",

        aboutFile: `\\\\${machineName}\\Final_Dbbweb\\ApplicationDsls\\CI\\About.DSL`

    };

}

module.exports = {

    getMachineDetails

};