const express=require('express')
const {getAll,insertUsers,login}=require("../controllers/user_controller")
const userRouter=express.Router()
const {roleCheck}=require('../middleware/auth_middleware')

userRouter.get("/",roleCheck('MANAGER'),async(req,res)=> {
    const data=await getAll();
    res.send(data);
})

userRouter.post("/",roleCheck('MANAGER'),async(req,res)=> {
    const data=await insertUsers(req.body)
    res.send(data);
})

userRouter.get("/login",async(req,res)=> {
    const data=await login(req.body)
    res.send(data);
})

module.exports=userRouter



