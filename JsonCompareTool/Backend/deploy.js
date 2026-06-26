const fs = require("fs");

const iconv = require("iconv-lite");

const JSON5 = require("json5");

function readJson(file){

    const buffer = fs.readFileSync(file);

    let content;

    if(

        buffer[0]===0xFF &&

        buffer[1]===0xFE

    ){

        content = iconv.decode(

            buffer,

            "utf16-le"

        );

    }

    else{

        content = buffer.toString(

            "utf8"

        );

    }

    return JSON5.parse(content);

}

function setValue(

    obj,

    path,

    value

){

    const keys = path.split(".");

    let current = obj;

    for(

        let i=0;

        i<keys.length-1;

        i++

    ){

        const key = keys[i];

        if(

            !current[key]

        ){

            current[key]={};

        }

        current=current[key];

    }

    current[

        keys[keys.length-1]

    ]=value;

}

function applyChanges(

    configFile,

    changes

){

    console.log("Config File");

console.log(configFile);

console.log("Changes");

console.log(changes);

    const config = readJson(

        configFile

    );

    const backup=

    configFile.replace(

        ".json",

        "_backup.json"

    );

    fs.copyFileSync(

        configFile,

        backup

    );

    changes.forEach(change=>{

        setValue(

            config,

            change.tag,

            change.newValue

        );

    });

    fs.writeFileSync(

        configFile,

        JSON.stringify(

            config,

            null,

            2

        )

    );

    return true;

}

module.exports={

applyChanges

};