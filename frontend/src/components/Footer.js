import React from 'react';
import '../style/Footer.css'; // Make sure this path matches your structure
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-sections">
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Admin Login</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: support@lms.com</p>
          <p>Phone: +91-9876543210</p>
          <p>Address: Delhi, India</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <FaFacebook />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedin />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <hr />
        <p>&copy; {new Date().getFullYear()} Leave Management System. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
