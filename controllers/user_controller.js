const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const { getAllUsers, insertUser, getUserByEmail } = require('../models/user.model')
const { getRoleById, getRoleByName } = require('../models/role.model')

const ROUNDS = 12

async function insertUsers(userData) {
    try {
        if (!userData || !userData.email || !userData.password || !userData.name) {
            return { code: 400, message: 'name, email and password are required' }
        }

        if (userData.role) {
            if (typeof userData.role === 'number') {

                const role = await getRoleById(userData.role);
                if (role) role_id = role.id;

            } else if (typeof userData.role === 'string') {

                const role = await getRoleByName(userData.role)
                if (role) role_id = role.id
            }
        }

        const hashed = await bcrypt.hash(userData.password, ROUNDS)
        const toInsert = { name: userData.name, email: userData.email, password: hashed, role_id }
        const result = await insertUser(toInsert)
        return { code: 201, data: { insertId: result.insertId }, message: 'User inserted successfully' }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function login(userData) {
    try {
        if (!userData || !userData.email || !userData.password) {
            return {code: 400, message: 'Email and password required' }
        }
        const user =await getUserByEmail(userData.email)
        if (!user) {
            return {code: 404, message: 'User not found' }
        }
        const match =await bcrypt.compare(userData.password, user.password)
        if (!match){
             return { code: 400, message: 'Invalid credentials' }
        }
        const payload = { id: user.id, email: user.email, role: user.role_name || user.role_id }
        const secret = process.env.JWT_SECRET || 'shhhh'
        const token = jwt.sign(payload, secret, { expiresIn: '8h' })

        return {code:200,data:{ token,user:{id:user.id, email:user.email, name:user.name, role:user.role_id }},message: 'User login successful' }
    } catch (err) {
        return {code:500, message:err.message}
    }
}

async function getAll() {
    try {
        const rows = await getAllUsers()
        return { code: 200, data: rows, message: 'Users fetched successfully' }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

module.exports = { getAll, insertUsers, login }