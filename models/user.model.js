const db = require("../databse/db")

async function getAllUsers() {
    try {
        const rows = await db.query(
            `SELECT u.id,u.name,u.email,u.role_id,r.name AS role_name
             FROM users u
             LEFT JOIN roles r ON u.role_id = r.id`
        )
        return rows
    } catch (err) {
        throw err
    }
}

async function getUserByEmail(email) {
    try {
        const rows = await db.query(
            `SELECT u.id,u.name,u.email,u.password,u.role_id,r.name AS role_name
             FROM users u
             LEFT JOIN roles r ON u.role_id = r.id
             WHERE u.email = ?`,
            [email]
        )
        return rows && rows.length ? rows[0] : null
    } catch (err) {
        throw err
    }
}

async function insertUser(userData) {
    try {
        const result = await db.query(
            "INSERT INTO users (name,email,password,role_id) VALUES (?,?,?,?)",
            [userData.name, userData.email, userData.password, userData.role_id]
        )
        return result
    } catch (err) {
        throw err
    }
}

module.exports = { getAllUsers, insertUser, getUserByEmail }
