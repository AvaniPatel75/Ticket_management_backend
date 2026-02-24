
const { getAllTicketsForRole, addTicket, updateStatus, deleteTicket, assignTicket, getTicketById, addStatusLog } = require('../models/ticket.model')

async function listTickets(user) {
    try {
        const rows = await getAllTicketsForRole(user.role, user.id)
        const data = rows.map(formatTicket)
        return { code: 200, data }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function createTicket(formData, user) {
    try {
        const payload = {
            title: formData.title,
            description: formData.description || null,
            priority: formData.priority || 'LOW',
            created_by: user.id,
            assigned_to: formData.assigned_to || null
        }
        const result = await addTicket(payload)
        const ticket = await getTicketById(result.insertId)
        return { code: 201, data: formatTicket(ticket) }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function doAssignTicket(ticketId, body) {
    try {
        await assignTicket(ticketId, body.userId)
        const ticket = await getTicketById(ticketId)
        return { code: 200, data: formatTicket(ticket) }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function doUpdateStatus(ticketId, body) {
    try {
        const before = await getTicketById(ticketId)
        const oldStatus = before && before.status ? before.status : null

        await updateStatus(ticketId, body.status)

        try {
            await addStatusLog(ticketId, oldStatus, body.status, body.changed_by || null)
        } catch (logErr) {
            console.error('Failed to write status log:', logErr.message)
        }

        const ticket = await getTicketById(ticketId)
        return { code: 200, data: formatTicket(ticket) }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

async function doDeleteTicket(ticketId) {
    try {
        const result = await deleteTicket(ticketId)
        return { code: 200, data: result }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}

function formatTicket(row) {
    if (!row) return null
    const created_by = row.created_by_id
        ? {
            id: row.created_by_id,
            name: row.created_by_name,
            email: row.created_by_email,
            role: { id: row.created_by_role_id, name: row.created_by_role_name },
            created_at: row.created_by_created_at
            }: null

    const assigned_to = row.assigned_to_id
        ? {
            id: row.assigned_to_id,
            name: row.assigned_to_name,
            email: row.assigned_to_email,
            role: { id: row.assigned_to_role_id, name: row.assigned_to_role_name },
            created_at: row.assigned_to_created_at
            }: null

    return {
        id: row.id,
        title: row.title,
        description: row.description,
        status: row.status,
        priority: row.priority,
        created_by,
        assigned_to,
        created_at: row.created_at
    }
}


module.exports = { listTickets, createTicket, doAssignTicket, doUpdateStatus, doDeleteTicket }