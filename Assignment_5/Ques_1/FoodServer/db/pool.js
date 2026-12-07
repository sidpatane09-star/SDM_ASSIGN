const mysql2 = require('mysql2/promise')
const pool = mysql2.createPool({
    host: 'food-db-c',
    user: 'root',
    password: 'manager',
    database: 'foodordering_db'
})

module.exports = pool
