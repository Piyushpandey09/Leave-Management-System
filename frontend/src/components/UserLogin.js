import React, { useState } from "react";
import "../style/UserLogin.css";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import loginIllustration from "../assets/login.png";
import axios from "axios";

function UserLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showSignup, setShowSignup] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const navigate = useNavigate();

  // Registration states
  const [name, setName] = useState("");
  const [user_id, setUserId] = useState("");
  const [mobile_number, setMobileNumber] = useState("");
  const [gmail_address, setEmail] = useState("");
  const [post, setPost] = useState("");
  const [Password, setRegPassword] = useState("");

  // ✅ LOGIN HANDLER
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:5001/api/login", {
        user_id: username,
        password: password,
      });

      if (res.data.success) {
        alert("Login Successful 🎉");

        // LocalStorage me data save
        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userId", username);
        localStorage.setItem("userName", res.data.user.name); // backend se aaya naam

        navigate("/user-dashboard");
      } else {
        alert(res.data.message || "Login failed");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Server error. Please try again.");
    }
  };

  // ✅ Registration Modal Toggle
  const handleSignupToggle = () => {
    setShowSignup(!showSignup);
    setRegistrationSuccess(false);
  };

  // ✅ Registration API Call
  const handleRegistration = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://127.0.0.1:5001/api/register",
        {
          name,
          user_id,
          mobile_number,
          gmail_address,
          post,
          password: Password,
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.status === 200) {
        setRegistrationSuccess(true);
        setName("");
        setUserId("");
        setMobileNumber("");
        setEmail("");
        setPost("");
        setRegPassword("");

        setTimeout(() => {
          setShowSignup(false);
          setRegistrationSuccess(false);
        }, 3000);
      }
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Error registering user. Please try again.");
    }
  };

  return (
    <div className="user-login-wrapper">
      {/* LEFT PANEL */}
      <div className="user-login-left">
        <img src={loginIllustration} alt="User Login" />
      </div>

      {/* RIGHT PANEL */}
      <div className="user-login-right">
        <h2>USER LOGIN</h2>

        <form onSubmit={handleLogin} className="user-login-form">
          <div className="user-input-box">
            <FaUser className="icon" />
            <input
              type="text"
              placeholder="User ID"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="user-input-box">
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

          <button type="submit" className="user-login-btn">
            Login
          </button>

          <p className="user-signup-link">
            Don’t have an account?{" "}
            <span onClick={handleSignupToggle}>Sign Up</span>
          </p>

          <a href="/" className="user-back-link">
            Get back to home page?
          </a>
        </form>
      </div>

      {/* SIGNUP MODAL */}
      {showSignup && (
        <div className="user-signup-modal">
          <div className="user-signup-content">
            <h3>User Registration</h3>
            <form onSubmit={handleRegistration}>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="User ID"
                value={user_id}
                onChange={(e) => setUserId(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Mobile Number"
                value={mobile_number}
                onChange={(e) => setMobileNumber(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Gmail Address"
                value={gmail_address}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Post"
                value={post}
                onChange={(e) => setPost(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={Password}
                onChange={(e) => setRegPassword(e.target.value)}
                required
              />

              <button type="submit" className="user-register-btn">
                Register
              </button>
              <button
                type="button"
                className="user-close-btn"
                onClick={handleSignupToggle}
              >
                Close
              </button>
            </form>

            {registrationSuccess && (
              <div className="user-success-popup">
                🎉 User registered successfully!
                <br />
                Please wait for Admin approval.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserLogin;
