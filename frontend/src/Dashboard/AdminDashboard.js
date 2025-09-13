import React from "react";
import { FaUsers, FaClipboardCheck, FaFileAlt, FaChartLine, FaKey,FaBell,FaCogs,} from "react-icons/fa";
import { Link } from "react-router-dom";
import "../style/AdminDashboard.css";

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      
      {/* 🔹 Sidebar */}
      <div className="admin-sidebar">
        <Link to="/admin-dashboard" className="sidebar-link">
          <FaChartLine /> Dashboard
        </Link>
        <Link to="/manage-employees" className="sidebar-link">
          <FaUsers /> Manage Employees
        </Link>
        <Link to="/Leave-Request" className="sidebar-link">
          <FaClipboardCheck /> Leave Requests
        </Link>
        <Link to="/Leave-History" className="sidebar-link">
          <FaFileAlt /> Leave History
        </Link>
        <Link to="/Create-Leave-Policy" className="sidebar-link">
          <FaChartLine /> Create Leave Policy
        </Link>
        <Link to="/User-Management" className="sidebar-link">
          <FaKey /> User Management
        </Link>
        <Link to="/Reports" className="sidebar-link">
          <FaChartLine /> Reports
        </Link>
        <Link to="/Notifications" className="sidebar-link">
          <FaBell /> Notifications
        </Link>
        <Link to="/Admin-Settings" className="sidebar-link">
          <FaCogs /> Settings
        </Link>
      </div>

      {/* 🔹 Main Content */}
      <div className="admin-content">
        <div className="dashboard-header">
          <h2>Admin Dashboard</h2>
          <p>Welcome back! Manage the system from here.</p>
        </div>

        {/* 🔹 Dashboard Overview */}
        <div className="section-box">
          <div className="section-title">📊 Dashboard Overview</div>
          <div className="dashboard-stats">
            <div className="stat-card">
              <div className="stat-icon"><FaUsers /></div>
              <div>
                <h3>52</h3>
                <p>Total Employees</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon"><FaClipboardCheck /></div>
              <div>
                <h3>10</h3>
                <p>Pending Leaves</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon"><FaFileAlt /></div>
              <div>
                <h3>200</h3>
                <p>Total Applications</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon"><FaChartLine /></div>
              <div>
                <h3>8</h3>
                <p>Active Policies</p>
              </div>
            </div>
          </div>
        </div>

        {/* 🔹 Quick Actions */}
        <div className="section-box">
          <div className="section-title">📋 Quick Actions</div>
          <div className="dashboard-actions">
            <Link to="/manage-employees" className="action-card">
              <div className="action-icon"><FaUsers /></div>
              <p>Manage Employees</p>
            </Link>
            <Link to="/Leave-Request" className="action-card">
              <div className="action-icon"><FaClipboardCheck /></div>
              <p>Leave Requests</p>
            </Link>
            <Link to="/Leave-History" className="action-card">
              <div className="action-icon"><FaFileAlt /></div>
              <p>Leave History</p>
            </Link>
            <Link to="/Create-Leave-Policy" className="action-card">           
              <div className="action-icon"><FaChartLine /></div>
              <p>Create Leave Policy</p>
            </Link>
            <Link to="/User-Management" className="action-card">               
              <div className="action-icon"><FaKey /></div>
              <p>User Management</p>
            </Link>
            <Link to="/Reports" className="action-card">
              <div className="action-icon"><FaChartLine /></div>
              <p>Reports</p>
            </Link>
            <Link to="/Notifications" className="action-card">
              <div className="action-icon"><FaBell /></div>
              <p>Notifications</p>
            </Link>
            <Link to="/Admin-Settings" className="action-card">         
              <div className="action-icon"><FaCogs /></div>
              <p>Settings</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
