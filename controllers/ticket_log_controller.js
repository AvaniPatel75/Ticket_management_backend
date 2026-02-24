const addIntoLogTable = require("../models/ticket_status_log.model")

async function createTicketLog(id,oldStatus,newStatus,user) {
    try {
        const payload = {
            ticketId: id,
            old_status: oldStatus,
            new_status:  newStatus,
            changed_by: user.id,
        }
        const result = await addIntoLogTable(payload)
        // const ticket = await getTicketById(result.insertId)
        return { code: 201, data: formatTicket(result) }
    } catch (err) {
        return { code: 500, message: err.message }
    }
}


async function createTicketLog2(oldTicketData, newTicketData, user) {
    try {
       
        const payload = {
            ticket_id: oldTicketData.id,
            old_status: oldTicketData.status,
            new_status: newTicketData.status,
            changed_by: user.id
        };
        if (payload.old_status === payload.new_status) {
            console.log("No status change detected. Skipping log creation.");
            return { code: 200, message: "No status change." };
        }

        const result = await addTicketLog(payload);
        if (result.affectedRows === 0) {
            throw new Error("Failed to create the ticket status log.");
        }

        return { code: 201, data: { logId: result.insertId, ...payload } };

    } catch (err) {
        console.error("Error in createTicketLog:", err.message);
        return { code: 500, message: err.message };
    }
}

module.exports={createTicketLog,createTicketLog2};