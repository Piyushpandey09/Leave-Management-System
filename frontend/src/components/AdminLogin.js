import React, { useState } from "react";
import "../style/AdminLogin.css";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaGoogle, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import loginIllustration from "../assets/login.png"; // use your image

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/admin-dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="admin-login-wrapper">
      
      {/* LEFT PANEL WITH IMAGE */}
      <div className="login-left">
        <img src={loginIllustration} alt="Admin Login" />
      </div>

      {/* RIGHT PANEL WITH FORM */}
      <div className="login-right">
        <h2>ADMIN LOGIN</h2>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-box">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="User Name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-box">
            <FaLock className="icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="login-options">
            <label>
              <input type="checkbox" /> Keep me Reminded
            </label>
            <a href="#0">Forgot Password?</a>
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>

          <p className="or-text">or Sign in Using</p>

          <div className="social-login">
            <FaGoogle className="google" />
            <FaFacebook className="facebook" />
            <FaTwitter className="twitter" />
            <FaLinkedin className="linkedin" />
          </div>

          <p className="signup-text">
            Don’t have an account? <a href="#9">Sign Up Now</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
