const fs = require("fs");

const machineMap = require("./machineMap");

const { getConnection } = require("./db");

function getFileVersion(machine) {

    const details = machineMap[machine.toLowerCase()];

    if (!details) {

        throw new Error("Machine configuration not found.");

    }

    console.log("Machine :", machine);

    console.log("About.DSL :", details.aboutDsl);

    if (!fs.existsSync(details.aboutDsl)) {

        throw new Error(

            "About.DSL not found.\n" +

            details.aboutDsl

        );

    }

    const text = fs.readFileSync(

        details.aboutDsl,

        "utf8"

    );

    const match = text.match(

        /CreditProcessing\s+([0-9.]+)/i

    );

    if (!match) {

        throw new Error(

            "Unable to read label version."

        );

    }

    return {

        version: match[1].trim(),

        details

    };

}

async function getDatabaseVersion(details) {

    const pool = await getConnection(

        details.database

    );

    const result = await pool

        .request()

        .query(`

            Select Top 1 Appversion

            From Version With (Nolock)

            Order By EntryId Desc

        `);

    await pool.close();

    if (!result.recordset.length)

        return "";

    return result.recordset[0]

        .Appversion

        .trim();

}

async function getMachineInfo(machine) {

    const file = getFileVersion(machine);

    const dbVersion =

        await getDatabaseVersion(

            file.details

        );

    return {

        machine,

        fileVersion: file.version,

        dbVersion,

        database:

            file.details.database,

        status:

            file.version === dbVersion

                ? "MATCH"

                : "MISMATCH",

        lastRefresh:

            new Date()

            .toLocaleString()

    };

}

module.exports = {

    getMachineInfo

};