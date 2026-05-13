const mysql = require("mysql2");
const util = require("util");

const conn = mysql.createConnection({
    host:"bucbazar0bwplgu8g3cb-mysql.services.clever-cloud.com",
    user:"uprv9zeda67bts88",
    password:"uprv9zeda67bts88",
    database:"bucbazar0bwplgu8g3cb",
     port: 3307
})

const exe = util.promisify(conn.query).bind(conn);

module.exports = exe;