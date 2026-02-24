const db = require('../databse/db')

async function getAllTicketsForRole(role, userId) {
  try {
    if (role === 'MANAGER') {
      const rows = await db.query(
        `SELECT t.id,t.title,t.description,t.status,t.priority,t.created_by,t.assigned_to,t.created_at,
                cu.id AS created_by_id, cu.name AS created_by_name, cu.email AS created_by_email, cu.role_id AS created_by_role_id, cr.name AS created_by_role_name, cu.created_at AS created_by_created_at,
                au.id AS assigned_to_id, au.name AS assigned_to_name, au.email AS assigned_to_email, au.role_id AS assigned_to_role_id, ar.name AS assigned_to_role_name, au.created_at AS assigned_to_created_at
         FROM tickets t
         LEFT JOIN users cu ON t.created_by=cu.id
         LEFT JOIN roles cr ON cu.role_id=cr.id
         LEFT JOIN users au ON t.assigned_to=au.id
         LEFT JOIN roles ar ON au.role_id=ar.id`
      )
      return rows
    }
    const rows = await db.query(
      `SELECT t.id,t.title,t.description,t.status,t.priority,t.created_by,t.assigned_to,t.created_at,
              cu.id AS created_by_id, cu.name AS created_by_name, cu.email AS created_by_email, cu.role_id AS created_by_role_id, cr.name AS created_by_role_name, cu.created_at AS created_by_created_at,
              au.id AS assigned_to_id, au.name AS assigned_to_name, au.email AS assigned_to_email, au.role_id AS assigned_to_role_id, ar.name AS assigned_to_role_name, au.created_at AS assigned_to_created_at
       FROM tickets t
       LEFT JOIN users cu ON t.created_by=cu.id
       LEFT JOIN roles cr ON cu.role_id=cr.id
       LEFT JOIN users au ON t.assigned_to=au.id
       LEFT JOIN roles ar ON au.role_id=ar.id
       WHERE t.created_by = ? OR t.assigned_to = ?`,
      [userId, userId]
    )
    return rows
  } catch (err) {
    throw err
  }
}

async function addTicket({ title, description, priority, created_by, assigned_to = null }) {
  try {
    const result = await db.query(
      `INSERT INTO tickets (title,description,status,priority,created_by,assigned_to,created_at)
       VALUES (?,?,'OPEN',?,?,?,NOW())`,
      [title, description, priority || 'LOW', created_by, assigned_to]
    )
    return { insertId: result.insertId }
  } catch (err) {
    throw err
  }
}

async function assignTicket(id, userid) {
  try {
    const result = await db.query(`UPDATE tickets SET assigned_to = ? WHERE id = ?`, [userid, id])
    return result
  } catch (err) {
    throw err
  }
}

async function updateStatus(id, status) {
  try {
    const result = await db.query(`UPDATE tickets SET status = ? WHERE id = ?`, [status, id])
    return result
  } catch (err) {
    throw err
  }
}

async function addStatusLog(ticketId, oldStatus, newStatus, changedBy) {
  try {
    const result = await db.query(
      `INSERT INTO ticket_status_logs (ticket_id, old_status, new_status, changed_by, changed_at) VALUES (?,?,?,?,NOW())`,
      [ticketId, oldStatus, newStatus, changedBy]
    )
    return { insertId: result.insertId }
  } catch (err) {
    throw err
  }
}

async function deleteTicket(id) {
  try {
    const result = await db.query(`DELETE FROM tickets WHERE id = ?`, [id])
    return result
  } catch (err) {
    throw err
  }
}

async function getTicketById(id) {
  try {
    const rows = await db.query(
      `SELECT t.id,t.title,t.description,t.status,t.priority,t.created_by,t.assigned_to,t.created_at,
              cu.id AS created_by_id, cu.name AS created_by_name, cu.email AS created_by_email, cu.role_id AS created_by_role_id, cr.name AS created_by_role_name, cu.created_at AS created_by_created_at,
              au.id AS assigned_to_id, au.name AS assigned_to_name, au.email AS assigned_to_email, au.role_id AS assigned_to_role_id, ar.name AS assigned_to_role_name, au.created_at AS assigned_to_created_at
       FROM tickets t
       LEFT JOIN users cu ON t.created_by=cu.id
       LEFT JOIN roles cr ON cu.role_id=cr.id
       LEFT JOIN users au ON t.assigned_to=au.id
       LEFT JOIN roles ar ON au.role_id=ar.id
       WHERE t.id = ?`,
      [id]
    )
    return rows && rows.length ? rows[0] : null
  } catch (err) {
    throw err
  }
}

module.exports = { getAllTicketsForRole, addTicket, updateStatus, deleteTicket, assignTicket, getTicketById, addStatusLog }

