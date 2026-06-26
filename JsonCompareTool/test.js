const sql = require("mssql");

const config = {
    user: "sa",
    password: "cekpet786",
    server: "XEON-s11",
    database: "autolab72016_ci",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

async function test() {
    try {
        await sql.connect(config);
        console.log("Connected Successfully");
    } catch (err) {
        console.error(err);
    } finally {
        sql.close();
    }
}

test();