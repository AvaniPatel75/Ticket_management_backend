const db = require("../databse/db")

async function getRoleById(id) {
    try {
        const rows = await db.query("SELECT id,name FROM roles WHERE id = ?", [id])
        return rows && rows.length ? rows[0] : null
    } catch (err) {
        throw err
    }
}

async function getRoleByName(name) {
    try {
        const rows = await db.query("SELECT id,name FROM roles WHERE name = ?", [name])
        return rows && rows.length ? rows[0] : null
    } catch (err) {
        throw err
    }
}

module.exports = { getRoleById, getRoleByName }