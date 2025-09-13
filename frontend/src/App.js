import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import AdminLogin from './components/AdminLogin'; // ✅ Make sure this file exists
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import AdminDashboard from './Dashboard/AdminDashboard'; 
import ManageEmployees from './Pages/ManageEmployees';
import LeaveRequest from './Pages/LeaveRequests';
import LeaveHistory from './Pages/LeaveHistory';
import AdminSettings from './Pages/AdminSettings';
import CreateLeavePolicy from './Pages/CreateLeavePolicy';
import UserManagement from './Pages/UserManagement';
import UserLogin from './components/UserLogin';
import UserDashboard from './Dashboard/UserDashboard';
import ApplyLeave from './UserDashboardPages/ApplyLeave';
import LeaveStatus from './UserDashboardPages/LeaveStatus';
import UserProfile from './UserDashboardPages/UserProfile';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Top Navigation */}
        <Navbar />

        {/* Routing */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/manage-employees" element={<ManageEmployees />} />
          <Route path="/leave-Request" element={<LeaveRequest />} />
          <Route path="/leave-History" element={<LeaveHistory />} />
          <Route path="/Create-Leave-Policy" element={<CreateLeavePolicy />} />
          <Route path= "/User-Management" element={<UserManagement/>}/>
          <Route path= "/Admin-Settings" element={<AdminSettings/>}/>
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/user-login" element={<UserLogin />} />
          <Route path="/user-apply-leave" element={<ApplyLeave />} />
          <Route path="/user-leave-status" element={<LeaveStatus/>}/>
          <Route path="/user-profile" element={<UserProfile/>}/>




       </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;

  