const express = require('express')
const { createComment, listComments, editComment, removeComment } = require('../controllers/ticket_comment_controller')
const { roleCheck } = require('../middleware/auth_middleware')

const commentRouter = express.Router({ mergeParams: true })

commentRouter.get('/', roleCheck('MANAGER', 'USER', 'SUPPORT'), async (req, res) => {
  const result = await listComments(req.params.id)
  return res.status(result.code || 200).json(result)
})

commentRouter.post('/:id/comments', roleCheck('MANAGER', 'USER', 'SUPPORT'), async (req, res) => {
  const result = await createComment(req.params.id, req.user, req.body)
  return res.status(result.code || 200).json(result)
})


commentRouter.patch('/:commentId', roleCheck('MANAGER', 'USER', 'SUPPORT'), async (req, res) => {
  const result = await editComment(req.params.id, req.params.commentId, req.user, req.body)
  return res.status(result.code || 200).json(result)
})

commentRouter.delete('/:commentId', roleCheck('MANAGER', 'USER', 'SUPPORT'), async (req, res) => {
  const result = await removeComment(req.params.id, req.params.commentId, req.user)
  return res.status(result.code || 200).json(result)
})

commentRouter.patch('/', roleCheck('MANAGER', 'USER', 'SUPPORT'), async (req, res) => {
  const { commentId } = req.body || {}
  if (!commentId) return res.status(400).json({ code: 400, message: 'commentId required in body' })
  const result = await editComment(req.params.id, commentId, req.user, req.body)
  return res.status(result.code || 200).json(result)
})

commentRouter.delete('/', roleCheck('MANAGER', 'USER', 'SUPPORT'), async (req, res) => {
  const { commentId } = req.body || {}
  if (!commentId) return res.status(400).json({ code: 400, message: 'commentId required in body' })
  const result = await removeComment(req.params.id, commentId, req.user)
  return res.status(result.code || 200).json(result)
})

module.exports = commentRouter
