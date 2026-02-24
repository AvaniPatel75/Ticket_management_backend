const express=require('express')
const { listTickets, createTicket, doAssignTicket, doUpdateStatus, doDeleteTicket } = require('../controllers/ticket_controller')
const ticketRouter = express.Router()
const { createComment} = require('../controllers/ticket_comment_controller')
const { roleCheck } = require('../middleware/auth_middleware')
const {}=require("../controllers/ticket_log_controller")

ticketRouter.get('/', roleCheck('MANAGER'),async(req,res)=>{
    const result=await listTickets(req.user)
    return res.status(result.code).json(result)
})

ticketRouter.post('/', roleCheck('MANAGER', 'USER'),async(req, res)=>{
    const result = await createTicket(req.body, req.user)
    return res.status(result.code).json(result)
})

ticketRouter.patch('/:id/assign', roleCheck('MANAGER', 'SUPPORT'),async(req,res)=>{
    const result = await doAssignTicket(req.params.id, req.body)
    return res.status(result.code).json(result)
})

ticketRouter.patch('/:id/status', roleCheck('MANAGER', 'SUPPORT'),async(req,res)=>{
    const result = await doUpdateStatus(req.params.id, req.body)
    // const data=await createTicketLog(req.params.id,)
    return res.status(result.code).json(result)
})

ticketRouter.delete('/:id', roleCheck('MANAGER'),async(req,res)=>{
    const result = await doDeleteTicket(req.params.id)
    return res.status(result.code).json(result)
})


ticketRouter.post('/:id/comments', roleCheck('MANAGER', 'USER', 'SUPPORT'), async (req, res) => {
  const result = await createComment(req.params.id, req.user, req.body)
  return res.status(result.code || 200).json(result)
})

module.exports = ticketRouter



