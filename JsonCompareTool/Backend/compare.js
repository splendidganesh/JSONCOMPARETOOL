const fs = require("fs");
const iconv = require("iconv-lite");

function readFileContent(filePath) {

    const buffer = fs.readFileSync(filePath);

    let content;

    // UTF16 LE

    if (

        buffer[0] === 0xFF &&

        buffer[1] === 0xFE

    ) {

        content = iconv.decode(

            buffer,

            "utf16-le"

        );

    }

    // UTF8

    else {

        content = buffer.toString(

            "utf8"

        );

    }

    // Remove BOM

    content = content.replace(

        /^\uFEFF/,

        ""

    );

    return content;

}

function readConfig(filePath) {

    return JSON.parse(

        readFileContent(

            filePath

        )

    );

}

function readDelta(filePath) {

    let content = readFileContent(

        filePath

    );

    // Remove ONLY comments from delta files

    content = content.replace(

        /^\s*\/\/.*$/gm,

        ""

    );

    return JSON.parse(

        content

    );

}

function compareJson(

    deltaFile,

    configFile

) {

    let delta;

    let config;

    try {

        delta = readDelta(

            deltaFile

        );

    }

    catch(err){

        console.log(

            "Invalid Delta"

        );

        console.log(

            deltaFile

        );

        return [];

    }

    try {

        config = readConfig(

            configFile

        );

    }

    catch(err){

        console.log(

            "Invalid Config"

        );

        console.log(

            configFile

        );

        return [];

    }

    const changes = [];

    // CoreCard Delta format

    if (

        delta.DeltaChanges

    ) {

        delta.DeltaChanges

        .forEach(item => {

            if (

                !item.changes

            )

            return;

            compareRecursive(

                item.changes,

                config,

                "",

                changes

            );

        });

    }

    // Standard JSON

    else {

        compareRecursive(

            delta,

            config,

            "",

            changes

        );

    }

    return changes;

}

function compareRecursive(

    delta,

    config,

    prefix,

    changes

) {

    Object.keys(

        delta

    )

    .forEach(key => {

        const fullKey =

        prefix ?

        prefix + "." + key :

        key;

        if (

            typeof delta[key]

            === "object"

            &&

            delta[key]

            !== null

            &&

            !Array.isArray(

                delta[key]

            )

        ) {

            compareRecursive(

                delta[key],

                config ?

                config[key]

                : {},

                fullKey,

                changes

            );

        }

        else {

            const oldValue =

            config ?

            config[key]

            : undefined;

            const newValue =

            delta[key];

            if (

                oldValue !==

                newValue

            ) {

                changes.push({

                    tag: fullKey,

                    oldValue,

                    newValue

                });

            }

        }

    });

}

module.exports = {

    compareJson

};