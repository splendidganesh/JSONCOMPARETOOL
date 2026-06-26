const fs = require("fs");
const path = require("path");

const { compareJson } = require("./compare");

function normalize(str) {

    return str
        .toLowerCase()
        .replace(/[^a-z]/g, "");

}

/**

function findAppSettings(folderPath) {

    if (!fs.existsSync(folderPath)) {

        return null;

    }

    const items = fs.readdirSync(folderPath);

    for (const item of items) {

        const fullPath = path.join(

            folderPath,

            item

        );

        const stat = fs.statSync(

            fullPath

        );

        if (stat.isDirectory()) {

            const found = findAppSettings(

                fullPath

            );

            if (found)

                return found;

        }

        if (

            item.toLowerCase()

            === "appsettings.json"

        ) {

            return fullPath;

        }

    }

    return null;

}

**/


function scan(buildPath, vmPath, machine) {

    const result = [];

    const machineRoot = path.join(

        vmPath,

        machine

    );


    const buildApps = fs.readdirSync(

        buildPath

    )

    .filter(item =>

        fs.statSync(

            path.join(

                buildPath,

                item

            )

        ).isDirectory()

    );

    const folders = fs.readdirSync(

        machineRoot

    );

    console.log("Machine Root:", machineRoot);

console.log("Folders Found:");

folders.forEach(f => console.log(f));

    buildApps.forEach(app => {


        const deltaFile = path.join(

            buildPath,

            app,

            "appsettings_Delta.json"

        );

        if (

            !fs.existsSync(

                deltaFile

            )

        ) {

            return;

        }

function buildConfigCache(machineRoot) {

    const cache = {};

    if (!fs.existsSync(machineRoot))
        return cache;

    const folders = fs.readdirSync(machineRoot);

    folders.forEach(folder => {

        const configPath = path.join(
            machineRoot,
            folder,
            "appsettings.json"
        );

        if (fs.existsSync(configPath)) {

            cache[normalize(folder)] = configPath;

        }

    });

    return cache;

}

        const mappings = {

    "CoreCollectionsApi": "Autolab7CoreEdgeApi",

    "CoreCollectionsV2": "CoreCollectionsV2",

    "SelfServiceV2": "SelfServiceV2"

};

const target = app.toLowerCase();

const matchedFolder = folders.find(folder => {

    const normalizedFolder = normalize(folder);

    const normalizedApp = normalize(target);

    console.log(
        normalizedFolder,
        " <-> ",
        normalizedApp
    );

    return normalizedFolder.includes(
        normalizedApp
    );

});

const APP_MAPPING = {

    CoreCollectionsApi: "CoreEdgeApi",

    CoreCollectionsV2: "CoreCollectionV2",

    SelfServiceV2: "SelfServiceV2"

};

        if (!matchedFolder)

            return;

    const configFile = path.join(

    machineRoot,

    matchedFolder,

    "appsettings.json"

);

if (!fs.existsSync(configFile)) {

    console.log("Config not found");

    return;

}

        if (!configFile)

            return;

        let changes = [];

        try {

            changes = compareJson(

                deltaFile,

                configFile

            );

        }

        catch(err){

            console.log(

                "Skipping",

                app,

                err.message

            );

            return;

        }

        if (

            changes.length > 0

        ) {

            result.push({

                app,

                configFile,
                
                changes

            });

        }

    });

    return result;

}

module.exports = {

    scan

};