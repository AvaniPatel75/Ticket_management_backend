const express=require('express')
const {login}=require("../controllers/auth_controller")
const authRouter=express.Router()

authRouter.get("/login",async(req,res)=> {
        const data=await login(req.body)
        res.send(data);
})
authRouter.post('/login', async (req, res) => {
    const result = await login(req.body)
    return res.status(result && result.code ? result.code : 200).json(result)
})


module.exports=authRouter




