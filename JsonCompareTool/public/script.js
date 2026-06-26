let compareData = [];

async function loadMachines(){

const vmPath=document

.getElementById("vmPath")

.value.trim();

const response=await fetch(

"/api/machines",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

vmPath

})

}

);

const data=await response.json();

const dropdown=document

.getElementById("machines");

dropdown.innerHTML="";

data.forEach(machine=>{

dropdown.innerHTML+=`

<option value="${machine}">

${machine}

</option>

`;

});

}

async function compareJsons(){

try{

document.getElementById(

"loader"

).style.display=

"block";

document.getElementById(

"loaderText"

).innerText=

"📂 Comparing files...";

document.getElementById(

"output"

).innerHTML="";

const buildPath=

document.getElementById(

"buildPath"

).value.trim();

const vmPath=

document.getElementById(

"vmPath"

).value.trim();

const machine=

document.getElementById(

"machines"

).value;

const response=

await fetch(

"/api/compare",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

buildPath,

vmPath,

machine

})

}

);

if(

!response.ok

){

alert(

"Compare failed"

);

return;

}

const data=

await response.json();

/* VERY IMPORTANT */

compareData=data;

console.log(

"COMPARE RESULT"

);

console.log(

compareData

);

document.getElementById(

"loader"

).style.display=

"none";

let html="";

let totalApps=0;

let totalChanges=0;

data.forEach(app=>{

totalApps++;

totalChanges +=

app.changes.length;

const jsonObj={};

app.changes.forEach(change=>{

const keys=

change.tag.split(".");

let current=jsonObj;

keys.forEach((key,index)=>{

if(

index===

keys.length-1

){

current[key]=

change.newValue;

}

else{

if(

!current[key]

){

current[key]={};

}

current=

current[key];

}

});

});

const jsonText=

JSON.stringify(

jsonObj,

null,

2

);

html += `

<div class="appCard">

<label>

<input

type="checkbox"

class="appCheckbox"

value="${app.app}"

>

Apply this application

</label>

<div class="appHeader">

<h2>

📦 ${app.app}

</h2>

<div class="appInfo">

<span>

🖥️ ${machine}

</span>

<span>

🔄 ${app.changes.length}

changes

</span>

<span>

⚠️ Review Required

</span>

</div>

</div>

<div

class="jsonBox"

id="${app.app}"

>

${jsonText}

</div>

<button

class="copyBtn"

onclick="copyJson('${app.app}')"

>

📋 Copy JSON

</button>

<button

class="downloadBtn"

onclick="downloadJson('${app.app}')"

>

📄 Download JSON

</button>

</div>

`;

});

document.getElementById(

"output"

).innerHTML=

html;

document.getElementById(

"appCount"

).innerText=

totalApps;

document.getElementById(

"changeCount"

).innerText=

totalChanges;

}

catch(err){

document.getElementById(

"loader"

).style.display=

"none";

console.log(err);

alert(err.message);

}

}



function copyJson(id){

const text=

document.getElementById(

id

).innerText;

navigator.clipboard.writeText(

text

);

alert(

"Copied"

);

}



function downloadJson(id){

const text=

document.getElementById(

id

).innerText;

const blob=

new Blob(

[text],

{

type:

"application/json"

}

);

const link=

document.createElement(

"a"

);

link.href=

URL.createObjectURL(

blob

);

link.download=

id+".json";

link.click();

}



async function applySelected(){

try{

const checked=

document.querySelectorAll(

".appCheckbox:checked"

);

if(

checked.length===0

){

alert(

"Select applications"

);

return;

}

if(

!confirm(

"Apply selected changes ?"

)

){

return;

}

for(

const item of checked

){

const appName=

item.value;

const appData=

compareData.find(

x=>

x.app.toLowerCase()

===

appName.toLowerCase()

);

console.log(

appData

);

if(

!appData

){

continue;

}

const response=

await fetch(

"/api/apply",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

configFile:

appData.configFile,

changes:

appData.changes

})

}

);

if(

response.ok

){

console.log(

appName,

"updated"

);

}

}

alert(

"✅ Changes Applied"

);

}

catch(err){

console.log(err);

alert(

err.message

);

}

}


async function checkEnvironment() {
 const machine =document.getElementById("envMachine").value;

    if (!machine) {

        alert("Please select a machine.");

        return;

    }

    try {

        document.getElementById("versionStatus").innerHTML =
            "Checking...";

        const response = await fetch("/api/machines");

        const result = await response.json();

        if (!result.success) {

            alert(result.message);

            return;

        }

        const info = result.data;

        document.getElementById("machineName").innerHTML =
            info.machine;

        document.getElementById("fileVersion").innerHTML =
            info.fileVersion;

        document.getElementById("dbVersion").innerHTML =
            info.dbVersion;

        document.getElementById("databaseName").innerHTML =
            info.database;

        document.getElementById("lastRefresh").innerHTML =
            info.lastRefresh;

        const status =
            document.getElementById("versionStatus");

        if (info.status === "MATCH") {

            status.innerHTML =
                "🟢 Environment Healthy";

            status.style.color =
                "#22c55e";

        }
        else {

            status.innerHTML =
                "🔴 Version Mismatch";

            status.style.color =
                "#ef4444";

        }

    }
    catch(err){

        console.log(err);

        alert(err.message);

    }

}

async function refreshEnvironment() {

    const machine =
        document.getElementById("machines").value;

    if (!machine) {

        alert("Please select a machine.");

        return;

    }

    const response =
        await fetch("/api/machineInfo?machine=" +
            encodeURIComponent(machine));

    const result = await response.json();

    if (!result.success) {

        alert(result.message);

        return;

    }

    const info = result.data;

    document.getElementById("machineName").innerHTML =
        info.machine;

    document.getElementById("fileVersion").innerHTML =
        info.fileVersion;

    document.getElementById("dbVersion").innerHTML =
        info.dbVersion;

    document.getElementById("databaseName").innerHTML =
        info.database;

    document.getElementById("lastRefresh").innerHTML =
        info.lastRefresh;

    const status =
        document.getElementById("versionStatus");

    if (info.status === "MATCH") {

        status.innerHTML = "🟢 Environment Healthy";

        status.style.color = "#22c55e";

    } else {

        status.innerHTML = "🔴 Version Mismatch";

        status.style.color = "#ef4444";

    }

}
async function checkEnvironment(){

    const machine=document.getElementById("machines").value;

    if(!machine){

        alert("Please select a machine.");

        return;

    }

    document.getElementById("versionStatus").innerHTML="Checking...";
    document.getElementById("versionStatus").className="status-check";

    try{

        const response=await fetch(

            "/api/machineInfo?machine="+

            encodeURIComponent(machine)

        );

        const result=await response.json();

        if(!result.success){

            alert(result.message);

            return;

        }

        const info=result.data;

        document.getElementById("machineName").innerHTML=info.machine;

        document.getElementById("fileVersion").innerHTML=info.fileVersion;

        document.getElementById("dbVersion").innerHTML=info.dbVersion;

        document.getElementById("databaseName").innerHTML=info.database;

        document.getElementById("lastRefresh").innerHTML=info.lastRefresh;

        const status=document.getElementById("versionStatus");

        if(info.status==="MATCH"){

            status.innerHTML="🟢 Environment Healthy";

            status.className="status-good";

        }
        else{

            status.innerHTML="🔴 Version Mismatch";

            status.className="status-bad";

        }

    }

    catch(err){

        console.log(err);

        alert(err.message);

    }

}


async function loadEnvironmentMachines(){

    try{

        const response = await fetch("/api/environmentMachines");

        const data = await response.json();

        const dropdown = document.getElementById("envMachine");

        dropdown.innerHTML = "";

        data.forEach(machine=>{

            dropdown.innerHTML += `
                <option value="${machine}">
                    ${machine}
                </option>
            `;

        });

    }

    catch(err){

        console.log(err);

    }

}

window.onload = function () {

    loadEnvironmentMachines();

};
function exportExcel(){

alert(

"Excel Export Coming Next"

);

}