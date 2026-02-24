const { addComment, getCommentsByTicket, getCommentById, updateComment, deleteComment } = require('../models/ticket_comment.model')

function formatComment(row) {
    if (!row) return null
    return {
        id: row.id,
        comment: row.comment,
        created_at: row.created_at,
        user: {
        id: row.user_id,
        name: row.user_name,
        email: row.user_email,
        role: { id: row.user_role_id, name: row.user_role_name }
        }
    }
}

function isManager(user) {
    return user && user.role === 'MANAGER'
}

function isOwner(user, ownerId) {
    return user && user.id === ownerId
}

async function createComment(ticketId, user, body) {
    try {
        if (!body || typeof body.comment !== 'string' || !body.comment.trim()) {
            return {code:400,message: 'comment is required'}
        }

        const result = await addComment(ticketId, user.id, body.comment.trim())
        const created = await getCommentById(result.insertId)

        return { code: 201, data: formatComment(created) }

    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function listComments(ticketId) {
    try {
        const rows = await getCommentsByTicket(ticketId)
        const data = (rows || []).map(formatComment)

        return { code: 200, data }

    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function editComment(ticketId, commentId, user, body) {
    try {
        if (!body || typeof body.comment !== 'string' || !body.comment.trim()) {
            return { code: 400, message: 'comment is required' }
        }

        const existing = await getCommentById(commentId)
        if (!existing) return { code: 404, message: 'comment not found' }

        if (!isManager(user) && !isOwner(user, existing.user_id)) {
            return { code: 403, message: 'forbidden' }
        }

        await updateComment(commentId, body.comment.trim())
        const updated = await getCommentById(commentId)
        return { code: 200, data: formatComment(updated) }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function removeComment(ticketId, commentId, user) {
    try {
        const existing = await getCommentById(commentId)
        if (!existing) return { code: 404, message: 'comment not found' }

        if (!isManager(user) && !isOwner(user, existing.user_id)) {
            return { code: 403, message: 'forbidden' }
        }

        await deleteComment(commentId)
        return { code: 200, message: 'comment deleted' }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

module.exports = { createComment, listComments, editComment, removeComment }
