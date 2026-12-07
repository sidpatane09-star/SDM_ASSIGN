const mysql2 = require('mysql2/promise')
const pool = mysql2.createPool({
    host: 'db-c',
    user: 'root',
    password: 'manager',
    database: 'foodordering_db'
})

module.exports = pool
