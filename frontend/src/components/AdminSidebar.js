import React from "react";
import { Link } from "react-router-dom";
import { FaUsers, FaClipboardCheck, FaFileAlt,FaChartLine, FaKey, FaBell,FaCogs,FaHome} from "react-icons/fa";
import "../style/AdminSidebar.css"; // same CSS as before

const AdminSidebar = ({ children }) => {
  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <div className="admin-sidebar">
        <Link to="/admin-dashboard" className="sidebar-link">
          <FaHome /> Dashboard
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

      {/* Page Content */}
      <div className="admin-content">{children}</div>
    </div>
  );
};

export default AdminSidebar;








