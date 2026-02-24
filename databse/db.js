const {createPool} = require('mysql')
const {promisify} = require('util')

const pool = createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'ticket_db'
})

pool.query = promisify(pool.query).bind(pool)

module.exports = pool