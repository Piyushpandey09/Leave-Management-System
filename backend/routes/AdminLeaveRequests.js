const express = require('express');
const router = express.Router();
const { sql, poolPromise } = require('../db');

// @route   GET /api/admin/leave-requests
// @desc    Fetch all leave requests for admin (with latest status)
router.get("/leave-requests", async (req, res) => {
  try {
    const pool = await poolPromise;

    const result = await pool.request().query(`
      SELECT 
        al.id,
        al.user_id,
        al.name,
        al.leave_type,
        al.from_date,
        al.to_date,
        al.total_days,
        al.email,
        al.contact,
        al.reason,
        ISNULL(ls.status, 'Pending') AS status
      FROM apply_leaves al
      LEFT JOIN (
        SELECT leave_id, status
        FROM leave_status_history lsh
        WHERE decision_date = (
          SELECT MAX(decision_date)
          FROM leave_status_history
          WHERE leave_id = lsh.leave_id
        )
      ) ls ON al.id = ls.leave_id
      ORDER BY al.from_date DESC
    `);

    res.status(200).json(result.recordset);
  } catch (error) {
    console.error("Error fetching leave requests:", error);
    res.status(500).json({ error: "Failed to fetch leave requests" });
  }
});

// @route   POST /api/admin/update-leave-status
// @desc    Save leave decision to leave_status_history
router.post("/update-leave-status", async (req, res) => {
  try {
    const {
      leave_id,
      user_id,
      name,
      leave_type,
      from_date,
      to_date,
      total_days,
      email,
      contact,
      reason,
      status
    } = req.body;

    const pool = await poolPromise;

    await pool.request()
      .input('leave_id', sql.Int, leave_id)
      .input('user_id', sql.VarChar, user_id)
      .input('name', sql.VarChar, name)
      .input('leave_type', sql.VarChar, leave_type)
      .input('from_date', sql.Date, from_date)
      .input('to_date', sql.Date, to_date)
      .input('total_days', sql.Int, total_days)
      .input('email', sql.VarChar, email)
      .input('contact', sql.VarChar, contact)
      .input('reason', sql.Text, reason)
      .input('status', sql.VarChar, status)
      .query(`
        INSERT INTO leave_status_history 
        (leave_id, user_id, name, leave_type, from_date, to_date, total_days, email, contact, reason, status)
        VALUES 
        (@leave_id, @user_id, @name, @leave_type, @from_date, @to_date, @total_days, @email, @contact, @reason, @status)
      `);

    res.status(200).json({ message: "Leave status updated successfully" });

  } catch (error) {
    console.error("Error updating leave status:", error);
    res.status(500).json({ error: "Failed to update leave status" });
  }
});

module.exports = router;
