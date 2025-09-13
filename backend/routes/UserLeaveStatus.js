// routes/user.js
const express = require("express");
const router = express.Router();
const { sql, poolPromise } = require("../db");



router.get("/leave-status/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const pool = await poolPromise;

    const result = await pool.request()
      .input("userId", sql.VarChar, userId)
      .query(`
        SELECT id, leave_type, from_date, to_date, total_days, reason, status, decision_date
        FROM leave_status_history
        WHERE user_id = @userId
        ORDER BY from_date DESC
      `);

    res.json({
      success: true,
      data: result.recordset,
    });
  } catch (err) {
    console.error("Error fetching user leave status:", err);
    res.status(500).json({ success: false, error: "Failed to fetch leave status" });
  }
});

module.exports = router;
