
const { getMachineInfo } = require("./backend/machineInfo");
const { scan } = require("./backend/scanner");
const {applyChanges}=require("./backend/deploy");
const machines = require("./backend/machines");
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(express.json());

app.use(express.static("public"));


app.post("/api/machines",(req,res)=>{

try{

const vmPath=req.body.vmPath;

if(!vmPath){

return res.status(400).json({

error:"VM Path missing"

});

}

const folders=fs.readdirSync(vmPath)

.filter(folder=>{

return fs.statSync(

path.join(vmPath,folder)

).isDirectory();

});

res.json(folders);

}

catch(err){

res.status(500).json({

error:err.message

});

}

});

app.post("/api/machines", (req, res) => {

    

    try {

        const vmPath = req.body.vmPath;

        console.log("VM Path =", vmPath);

        if (!vmPath) {

            return res.status(400).json({

                error: "VM path is empty"

            });

        }

        if (!fs.existsSync(vmPath)) {

            return res.status(400).json({

                error: "Path does not exist"

            });

        }

        const machines = fs.readdirSync(vmPath)

            .filter(item => {

                return fs.statSync(

                    path.join(vmPath, item)

                ).isDirectory();

            });

        console.log(machines);

        res.json(machines);

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            error: err.message

        });

    }

});

app.post("/api/compare", (req, res) => {

    try {

        const {

            buildPath,

            vmPath,

            machine

        } = req.body;

        const data = scan(

            buildPath,

            vmPath,

            machine

        );

        res.json(data);

    }

    catch (err) {

        console.log(err);

        res.status(500)

        .json({

            error: err.message

        });

    }

});

app.post("/api/apply",(req,res)=>{

try{

console.log("Apply Request");

console.log(req.body);

const {

configFile,

changes

}=req.body;

applyChanges(

configFile,

changes

);

console.log("Updated");

console.log(configFile);

res.json({

success:true

});

}

catch(err){

console.log(err);

res.status(500)

.json({

error:err.message

});

}

});
/*
==========================================================
GET MACHINE INFORMATION
==========================================================
*/

app.get("/api/machineInfo", async (req, res) => {

    try {

        const machine = req.query.machine;

        const result =

            await getMachineInfo(machine);

        res.json({

            success: true,

            data: result

        });

    }

    catch(err){

        console.log(err);

        res.status(500).json({

            success:false,

            message:err.message

        });

    }


});

const envMachines = require("./backend/machines");

app.get("/api/environmentMachines", (req, res) => {

    res.json(envMachines);

});


app.listen(3000, () => {

    console.log("Server running on port 3000");

});