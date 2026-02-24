const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const { getUserByEmail } = require('../models/user.model')

async function login(userData) {
    try {
        if (!userData || !userData.email || !userData.password) {
            return { code: 400, message: 'Email and password required' }
        }

        const user=await getUserByEmail(userData.email)
        if (!user){
             return { code: 404, message: 'User not found' }
        }
        const match =await bcrypt.compare(userData.password, user.password)
        if (!match){
            return { code: 400, message: 'Invalid credentials' }
        }
        const payload ={id: user.id, email: user.email, role: user.role_name || user.role_id}
        const secret=process.env.JWT_SECRET || 'shhhh'
        const token=jwt.sign(payload,secret,{expiresIn: '1d'})

        return {code:200,data:{token},message: 'User login successful'}
    } catch (err) {
        return {code:501,message:err.message}
    }
}

module.exports = { login }