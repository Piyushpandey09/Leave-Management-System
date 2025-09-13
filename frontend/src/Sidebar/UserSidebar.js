import React from "react";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaClipboardCheck,
  FaFileAlt,
  FaBell,
  FaCogs,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import "../style/UserSidebar.css";

const UserSidebar = ({ children }) => {
  return (
    <div className="user-dashboard">
      <div className="user-sidebar">
        <Link to="/user-dashboard" className="user-sidebar-link">
          <FaHome /> Dashboard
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
          <FaSignOutAlt /> Logout
        </Link>
      </div>

      <div className="user-content">{children}</div>
    </div>
  );
};

export default UserSidebar;
