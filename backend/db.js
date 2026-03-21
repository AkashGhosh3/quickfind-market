const mysql = require("mysql2");
const db = mysql.createConnection({
    host: "caboose.proxy.rlwy.net",
    user: "root",
    password: "FDFpUsMteasqZZNKCLbVDoAXdveXqkPU",
    database: "railway",
    port: 24266
});
db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to Railway MySQL");
});

module.exports=db;