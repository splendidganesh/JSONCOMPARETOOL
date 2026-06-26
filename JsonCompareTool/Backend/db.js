const sql = require("mssql");

async function getConnection(database) {

    const config = {

        user: "SA",

        password: "cekpet786",

        server: "XEON-s11",

        database: database,

        options: {

            encrypt: false,

            trustServerCertificate: true

        }

    };

    return await sql.connect(config);

}

module.exports = {

    sql,

    getConnection

};