import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaClipboardCheck, FaFileAlt, FaBell, FaCogs, FaPlaneDeparture, FaHistory,FaUserCircle,} from "react-icons/fa";
import "../style/UserDashboard.css";
import "../style/UserSidebar.css";

const UserDashboard = () => {
  const [name, setName] = useState("");

  useEffect(() => {
    // localStorage se user ka naam aur post nikalna
    setName(localStorage.getItem("userName") || "");
  }, []);



  return (
    <div className="user-dashboard">
      {/* Sidebar */}
      <div className="user-sidebar">
        <Link to="/user-dashboard" className="user-sidebar-link">
          <FaUserCircle /> Dashboard
        </Link>
        <Link to="/user-apply-leave" className="user-sidebar-link">
          <FaClipboardCheck /> Apply Leave
        </Link>
        <Link to="/user-leave-status" className="user-sidebar-link">
          <FaFileAlt /> Leave Status
        </Link>
        <Link to="/user-View-Leave-Policy" className="user-sidebar-link">
          <FaBell /> View Leave Policy
        </Link>
        <Link to="/user-settings" className="user-sidebar-link">
          <FaCogs /> Settings
        </Link>
        <Link to="/user-profile" className="user-sidebar-link">
          <FaUserCircle /> Profile
        </Link>
        <Link to="/logout" className="user-sidebar-link">
          <FaUserCircle /> Logout
        </Link>
      </div>

      {/* Main Content */}
      <div className="user-content">
        <div className="dashboard-header">
          <h1>Welcome, {name || "User"} 👋</h1>
        </div>

        {/* Leave Summary */}
        <div className="user-section-box">
          <div className="user-section-title">📊 Leave Summary</div>
          <div className="user-dashboard-stats">
            <div className="user-stat-card">
              <div className="user-stat-icon">
                <FaPlaneDeparture />
              </div>
              <div>
                <h3>12</h3>
                <p>Leaves Taken</p>
              </div>
            </div>
            <div className="user-stat-card">
              <div className="user-stat-icon">
                <FaHistory />
              </div>
              <div>
                <h3>3</h3>
                <p>Pending Requests</p>
              </div>
            </div>
            <div className="user-stat-card">
              <div className="user-stat-icon">
                <FaFileAlt />
              </div>
              <div>
                <h3>18</h3>
                <p>Total Applications</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Access */}
        <div className="user-section-box">
          <div className="user-section-title">⚡ Quick Access</div>
          <div className="user-dashboard-actions">
            <Link to="/user-apply-leave" className="user-action-card">
              <div className="user-action-icon">
                <FaClipboardCheck />
              </div>
              <p>Apply Leave</p>
            </Link>
            <Link to="/user-leave-status" className="user-action-card">
              <div className="user-action-icon">
                <FaFileAlt />
              </div>
              <p>Leave Status</p>
            </Link>
            <Link to="/user-notifications" className="user-action-card">
              <div className="user-action-icon">
                <FaBell />
              </div>
              <p>View Leave Policy</p>
            </Link>
            <Link to="/user-settings" className="user-action-card">
              <div className="user-action-icon">
                <FaCogs />
              </div>
              <p>Settings</p>
            </Link>
            <Link to="/user-profile" className="user-action-card">
              <div className="user-action-icon">
                <FaUserCircle />
              </div>
              <p>Profile</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
