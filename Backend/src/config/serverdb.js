const mysql = require('mysql');
const path = require('path');
const dummyAdapter = require(path.join(__dirname, 'dummyAdapter'));

const conn = mysql.createConnection({
    host: '18.217.14.101',
    user: "awa_user",
    password: 'Abc12345',
    database: "c17001625"
});

let connected = false;
conn.connect((error) => {
    if (error) {
        console.log("Error en el servidor, usando datos dummy");
        connected = false;
    } else {
        console.log("Servidor de base de datos funcionando correctamente");
        connected = true;
    }
});

module.exports = {
    query: (sql, cb) => {
        if (connected) return conn.query(sql, cb);
        return dummyAdapter.query(sql, cb);
    }
};