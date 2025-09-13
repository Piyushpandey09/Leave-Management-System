const express = require('express');
const router = express.Router();
const { sql, poolPromise } = require('../db'); 

// @route   POST /api/user/apply-leave
// @desc    Submit a new leave request
router.post("/apply-leave", async (req, res) => {
  try {
    const {
      user_id,
      name,
      leave_type,
      from_date,
      to_date,
      total_days,
      email,
      contact,
      reason,
    } = req.body;

    let pool = await poolPromise;

    await pool.request()
      .input("user_id", sql.VarChar(10), user_id)
      .input("name", sql.VarChar(100), name)
      .input("leave_type", sql.VarChar(50), leave_type)
      .input("from_date", sql.Date, from_date)
      .input("to_date", sql.Date, to_date)
      .input("total_days", sql.Int, total_days)
      .input("email", sql.VarChar(100), email)
      .input("contact", sql.VarChar(20), contact)
      .input("reason", sql.VarChar(sql.MAX), reason)
      .query(`
        INSERT INTO apply_leaves
        (user_id, name, leave_type, from_date, to_date, total_days, email, contact, reason)
        VALUES (@user_id, @name, @leave_type, @from_date, @to_date, @total_days, @email, @contact, @reason)
      `);

    res.status(200).json({ message: "Leave request submitted successfully!" });
  } catch (error) {
    console.error("Leave apply error:", error);
    res.status(500).json({ error: "Something went wrong while applying leave." });
  }
});

// ✅ This GET route must be OUTSIDE the POST route
// @route   GET /api/user/user/:user_id
// @desc    Get all leave requests for a user
router.get("/user/:user_id", async (req, res) => {
  const { user_id } = req.params;

  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .input("user_id", sql.VarChar(10), user_id)
      .query(`SELECT * FROM apply_leaves WHERE user_id = @user_id ORDER BY id DESC`);

    res.status(200).json(result.recordset);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ error: "Unable to fetch leave data" });
  }
});

module.exports = router;
