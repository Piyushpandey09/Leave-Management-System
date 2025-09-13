const express = require("express");
const router = express.Router();
const path = require("path");
const multer = require("multer");
const { sql, poolPromise } = require("../db"); // DB connection and SQL types

// ✅ Multer Setup — File Upload Config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname); // Extract file extension
    cb(null, Date.now() + ext); // Create unique filename
  },
});

const upload = multer({ storage });


// ✅ GET: Fetch basic registration data from user_registration table
router.get("/user-registration/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    const pool = await poolPromise;

    const result = await pool
      .request()
      .input("userId", sql.VarChar(20), userId)
      .query("SELECT * FROM user_registration WHERE user_id = @userId");

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(result.recordset[0]);

  } catch (err) {
    console.error("❌ Database error:", err);
    res.status(500).json({ error: "Database error" });
  }
});


// ✅ POST: Save new user profile to user_profile table
router.post("/user-profile", upload.single("profileImage"), async (req, res) => {
  try {
    const {
      userId,
      name,
      gmail,
      phone,
      post,
      address,
      qualification,
      fatherName,
      motherName,
      aadharId,
      panId,
      gender,
      maritalStatus,
      dob,
    } = req.body;

    const profileImage = req.file ? req.file.filename : null;

    const pool = await poolPromise;

    await pool.request()
      .input("userId", sql.VarChar(20), userId)
      .input("name", sql.VarChar(100), name)
      .input("gmail", sql.VarChar(100), gmail)
      .input("mobile_number", sql.VarChar(20), phone)
      .input("post", sql.VarChar(100), post)
      .input("address", sql.Text, address)
      .input("qualification", sql.VarChar(100), qualification)
      .input("father_name", sql.VarChar(100), fatherName)
      .input("mother_name", sql.VarChar(100), motherName)
      .input("aadhar_id", sql.VarChar(20), aadharId)
      .input("pan_card_id", sql.VarChar(20), panId)
      .input("gender", sql.VarChar(10), gender)
      .input("marital_status", sql.VarChar(20), maritalStatus)
      .input("dob", sql.Date, dob)
      .input("profile_image", sql.VarChar(255), profileImage)
      .query(`
        INSERT INTO user_profile (
          user_id, name, gmail_address, mobile_number, post, address,
          qualification, father_name, mother_name, aadhar_id, pan_card_id,
          gender, marital_status, dob, profile_image
        )
        VALUES (
          @userId, @name, @gmail, @mobile_number, @post, @address,
          @qualification, @father_name, @mother_name, @aadhar_id, @pan_card_id,
          @gender, @marital_status, @dob, @profile_image
        )
      `);

    res.json({ message: "✅ Profile saved successfully" });

  } catch (err) {
    console.error("❌ Profile saving error:", err);
    res.status(500).json({ error: err.message || "Failed to save profile" });
  }
});


// ✅ GET: Fetch saved user profile from user_profile table
router.get("/user-profile/:userId", async (req, res) => {
  const userId = req.params.userId;

  try {
    const pool = await poolPromise;

    const result = await pool
      .request()
      .input("userId", sql.VarChar(20), userId)
      .query("SELECT * FROM user_profile WHERE user_id = @userId");

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: "Profile not found" });
    }

    res.json(result.recordset[0]);

  } catch (err) {
    console.error("❌ Fetch profile error:", err);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

module.exports = router;
