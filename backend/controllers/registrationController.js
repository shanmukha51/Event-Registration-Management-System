
const db = require("../config/db");

// 1. ADD REGISTRATION
exports.addRegistration = (req, res) => {

    const {
        student_id,
        student_name,
        email,
        event_name,
        event_category
    } = req.body;

    if (!student_id || !student_name || !email ||
        !event_name || !event_category) {

        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        INSERT INTO registrations
        (student_id, student_name, email, event_name, event_category)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        student_id,
        student_name,
        email,
        event_name,
        event_category
    ], (err, result) => {

        if (err) {
            console.log("MYSQL ERROR:", err);

            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Student already registered for this event"
                });
            }

            return res.status(500).json({
                message: "Unable to save registration",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Registration successful",
            id: result.insertId
        });
    });
};


// 2. DISPLAY AND FILTER REGISTRATIONS
exports.getRegistrations = (req, res) => {

    const eventName = req.query.eventName;

    let sql = "SELECT * FROM registrations";
    let values = [];

    if (eventName) {
        sql += " WHERE event_name LIKE ?";
        values.push(`%${eventName}%`);
    }

    sql += " ORDER BY id DESC";

    db.query(sql, values, (err, result) => {

        if (err) {
            console.log("FETCH ERROR:", err);

            return res.status(500).json({
                message: "Unable to fetch registrations"
            });
        }

        res.json(result);
    });
};


// 3. UPDATE REGISTRATION
exports.updateRegistration = (req, res) => {

    const { id } = req.params;

    const {
        student_id,
        student_name,
        email,
        event_name,
        event_category
    } = req.body;

    if (!student_id || !student_name || !email ||
        !event_name || !event_category) {

        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const sql = `
        UPDATE registrations
        SET student_id = ?,
            student_name = ?,
            email = ?,
            event_name = ?,
            event_category = ?
        WHERE id = ?
    `;

    db.query(sql, [
        student_id,
        student_name,
        email,
        event_name,
        event_category,
        id
    ], (err, result) => {

        if (err) {
            console.log("UPDATE ERROR:", err);

            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    message: "Student already registered for this event"
                });
            }

            return res.status(500).json({
                message: "Update failed",
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        res.json({
            message: "Registration updated successfully"
        });
    });
};


// 4. DELETE REGISTRATION
exports.deleteRegistration = (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM registrations WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            console.log("DELETE ERROR:", err);

            return res.status(500).json({
                message: "Delete failed"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Registration not found"
            });
        }

        res.json({
            message: "Registration deleted successfully"
        });
    });
};


// 5. EVENT-WISE PARTICIPANT COUNT
exports.getEventCounts = (req, res) => {

    const sql = `
        SELECT event_name, COUNT(*) AS total_participants
        FROM registrations
        GROUP BY event_name
        ORDER BY event_name
    `;

    db.query(sql, (err, result) => {

        if (err) {
            console.log("COUNT ERROR:", err);

            return res.status(500).json({
                message: "Unable to get event counts"
            });
        }

        res.json(result);
    });
};
