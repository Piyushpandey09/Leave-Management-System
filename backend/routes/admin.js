const express = require("express");
const router = express.Router();
const { sql, poolPromise } = require("../db");

// 1️⃣ Pending Users List
router.get("/pending-users", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT name, user_id, mobile_number, gmail_address, post, admin_approval
      FROM user_registration
      WHERE admin_approval = 0
    `);

    res.json(result.recordset);
  } catch (err) {
    console.error("Error fetching pending users:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 2️⃣ Approve User
router.put("/approve-user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await poolPromise;

    await pool.request()
      .input("user_id", sql.VarChar, id)
      .query(`
        UPDATE user_registration
        SET admin_approval = 1
        WHERE user_id = @user_id
      `);

    res.json({ message: "User approved successfully!" });
  } catch (err) {
    console.error("Error approving user:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
