const express=require('express')
require('dotenv').config()
const userRouter=require("./routes/user_routes")
const authRouter=require("./routes/auth_route")
const ticketRouter=require("./routes/ticket_route")
const {authMiddleware}=require("./middleware/auth_middleware")
const commentRouter = require('./routes/ticket_comment_route')
const app=express();
app.use(express.json());

app.use('/auth', authRouter);

app.use('/users', authMiddleware, userRouter);
app.use('/tickets', authMiddleware, ticketRouter);
// app.use('/tickets/:id/comments',authMiddleware,commentRouter)
app.use('/comments',authMiddleware,commentRouter)
app.listen(3000,()=>{
    console.log("server started at ", 3000);
})