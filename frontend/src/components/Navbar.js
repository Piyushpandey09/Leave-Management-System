import React, { useState, useEffect } from 'react';
import '../style/Navbar.css';
import { FaHome, FaInfoCircle, FaUserLock, FaPhone } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/leave.png';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const adminStatus = localStorage.getItem('adminLoggedIn') === 'true';
    const userStatus = localStorage.getItem('userLoggedIn') === 'true';

    setIsAdminLoggedIn(adminStatus);
    setIsUserLoggedIn(userStatus);

    if(userStatus){
      const name = localStorage.getItem('userName') || '';
      setUserName(name);
    } else {
      setUserName('');
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('adminLoggedIn');
    localStorage.removeItem('userLoggedIn');
    localStorage.removeItem('userName'); // clear name on logout too
    setIsAdminLoggedIn(false);
    setIsUserLoggedIn(false);
    setUserName('');
    navigate('/');
  };

  return (
    <div className="navbar-container">
      <header className="header">

        <div className="top-bar">
          <div className="top-left">
            <img src={logo} alt="Logo" className="site-logo" />
            <div className="logo-text">
              <h1>Leave Management System</h1>
              <p>Manage your employees & leaves online</p>
            </div>
          </div>

          <div className="top-right">
            {!isAdminLoggedIn && !isUserLoggedIn ? (
              <>
                <span>Home</span>
                <span>About Us</span>
                <span>Contact Us</span>
                <span>Admin Login</span>
              </>
            ) : (
              <div className="admin-controls">
                <span className="admin-label">
                  👤 {isAdminLoggedIn ? 'Admin Panel' : `Welcome, ${userName || 'User'}`}
                </span>
                <button className="logout-button" onClick={handleLogout}>
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {!isAdminLoggedIn && !isUserLoggedIn && (
          <nav className="main-nav">
            <ul>
              <li>
                <Link to="/"><FaHome /> HOME</Link>
              </li>
              <li>
                <Link to="/user-login"><FaInfoCircle /> USER LOGIN</Link>
              </li>
              <li>
                <Link to="/admin-login"><FaUserLock /> ADMIN LOGIN</Link>
              </li>
              <li>
                <Link to="/contact"><FaPhone /> CONTACT US</Link>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </div>
  );
}
export default Navbar;