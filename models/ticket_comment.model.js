const db = require('../databse/db')

async function addComment(ticketId, userId, comment) {
  try {
    const result = await db.query(
      `INSERT INTO ticket_comment (ticket_id,user_id,comment,created_at) VALUES (?,?,?,NOW())`,
      [ticketId, userId, comment]
    )
    return { insertId: result.insertId }
  } catch (err) {
    throw err
  }
}

async function getCommentsByTicket(ticketId) {
  try {
    const rows = await db.query(
      `SELECT c.id,c.comment,c.created_at,c.user_id,u.name AS user_name,u.email AS user_email,u.role_id AS user_role_id,r.name AS user_role_name
       FROM ticket_comment c
       JOIN users u ON c.user_id = u.id
       JOIN roles r ON u.role_id = r.id
       WHERE c.ticket_id = ticket_id
       ORDER BY c.created_at ASC`,
      [ticketId]
    )
    return rows
  } catch (err) {
    throw err
  }
}

async function getCommentById(commentId) {
  try {
    const rows = await db.query(
      `SELECT c.id,c.comment,c.created_at,c.ticket_id,c.user_id,u.name AS user_name,u.email AS user_email,u.role_id AS user_role_id,r.name AS user_role_name
       FROM ticket_comment c
       JOIN users u ON c.user_id = u.id
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE c.id = ?`,
      [commentId]
    )
    return rows && rows.length ? rows[0] : null
  } catch (err) {
    throw err
  }
}

async function updateComment(commentId, comment) {
  try {
    const result = await db.query(`UPDATE ticket_comment SET comment = ? WHERE id = ?`, [comment, commentId])
    return result
  } catch (err) {
    throw err
  }
}

async function deleteComment(commentId) {
  try {
    const result = await db.query(`DELETE FROM ticket_comment WHERE id = ?`, [commentId])
    return result
  } catch (err) {
    throw err
  }
}

module.exports = { addComment, getCommentsByTicket, getCommentById, updateComment, deleteComment }
