const express = require('express');
const cors = require('cors');
const path = require('path'); // for serving uploads folder
const app = express();

app.use(cors({
  origin: 'http://localhost:3000',  // frontend origin
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// To parse JSON bodies
app.use(express.json());
// To parse URL-encoded bodies (form submissions, multer)
app.use(express.urlencoded({ extended: true }));

// Serve static files from uploads folder so images can be accessed
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ✅ Routes
const authRoutes = require('./routes/UserLogin');
app.use('/api', authRoutes);

const adminRoutes = require("./routes/admin");
app.use("/api", adminRoutes);

const userLeaveApplyRoutes = require('./routes/UserLeaveApply');
app.use('/api/user', userLeaveApplyRoutes);

const adminLeaveRequests = require('./routes/AdminLeaveRequests');
app.use('/api/admin', adminLeaveRequests);

const UserLeaveStatus = require('./routes/UserLeaveStatus');
app.use('/api/user', UserLeaveStatus);

const userProfileRoutes = require('./routes/UserProfile');
app.use('/api', userProfileRoutes);

app.get('/', (req, res) => {
  res.send('Server running ✅');
});

const PORT = 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
