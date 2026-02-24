const jwt = require('jsonwebtoken')
const { getRoleById } = require('../models/role.model')

const authMiddleware = async (req, res, next) => {
    try {
        if (req.path && (req.path.includes('login') || req.path.includes('register'))) {
            return next()
        }

        const authHeader = req.headers && req.headers.authorization
        if (!authHeader) return res.status(401).json({ message: 'Unauthorized' })

        const parts = authHeader.split(' ')
        const token = parts.length === 2 ? parts[1] : parts[0]
        const secret = process.env.JWT_SECRET || 'shhhh'
        const payload = jwt.verify(token, secret)
        req.user = payload
        return next()
    } catch (err) {
        return res.status(403).json({ message: 'Forbidden' })
    }
}

const roleCheck=(...roles)=>async (req, res, next)=> {
    try {
        const userRole=req.user && req.user.role
        if (!userRole){
             return res.status(401).json({ message: 'Unauthorized' })
        }
        if (roles.includes(userRole)) return next()

        if (typeof userRole === 'number') {
            const role = await getRoleById(userRole)
            if (role && roles.includes(role.name)) return next()
        }
        return res.status(403).json({ message: 'Unauthorized' })
    } catch (err) {
        return res.status(500).json({ message: err.message })
    }
}

module.exports = { authMiddleware, roleCheck }