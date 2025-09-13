const express = require('express');
const router = express.Router();
const { sql, poolPromise } = require('../db'); // ✅ use poolPromise

// ✅ User Registration
router.post('/register', async (req, res) => {
  try {
    const { name, user_id, mobile_number, gmail_address, post, password } = req.body;
    const pool = await poolPromise;

    await pool.request()
      .input('name', sql.VarChar, name)
      .input('user_id', sql.VarChar, user_id)
      .input('mobile_number', sql.VarChar, mobile_number)
      .input('gmail_address', sql.VarChar, gmail_address)
      .input('post', sql.VarChar, post)
      .input('password', sql.VarChar, password)
      .input('admin_approval', sql.Bit, 0)
      .query(`
        INSERT INTO user_registration
        (name, user_id, mobile_number, gmail_address, post, password, admin_approval)
        VALUES (@name, @user_id, @mobile_number, @gmail_address, @post, @password, @admin_approval)
      `);

    res.status(200).json({ message: 'User registered successfully!' });
  } catch (err) {
    console.error('Registration Error:', err);
    res.status(500).json({ error: 'Internal Server Error', details: err.message });
  }
});

// ✅ User Login (with admin approval check)
// ✅ User Login (with admin approval check)
router.post('/login', async (req, res) => {
  const { user_id, password } = req.body;

  try {
    const pool = await poolPromise;

    const result = await pool.request()
      .input('user_id', sql.VarChar, user_id)
      .input('password', sql.VarChar, password)
      .query(`
        SELECT name, user_id, admin_approval 
        FROM user_registration 
        WHERE user_id=@user_id AND password=@password
      `);

    if (result.recordset.length === 0) {
      return res.json({ success: false, message: 'Invalid credentials' });
    }

    const user = result.recordset[0];

    if (!user.admin_approval) {
      return res.json({ success: false, message: 'Your account is pending admin approval.' });
    }

    return res.json({
      success: true,
      message: 'Login successful',
      user: {
        name: user.name,
        user_id: user.user_id,
      }
    });
  } catch (err) {
    console.error('Login Error:', err);
    res.status(500).json({ success: false, message: 'Server error', details: err.message });
  }
});


module.exports = router;
