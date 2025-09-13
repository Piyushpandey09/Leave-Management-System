import React, { useState, useEffect } from "react";
import "../style/Home.css";
import banner from "../assets/mange.jpg";
import { FaInfoCircle, FaListUl, FaThumbsUp, FaCogs, FaEnvelope, FaPhoneAlt, FaFacebook, FaTwitter, FaLinkedin, FaHandPointRight } from "react-icons/fa";

const Home = () => {
  const [activeTab, setActiveTab] = useState("about");
  const [currentView, setCurrentView] = useState("image");

  useEffect(() => {
    const cycle = () => {
      setCurrentView("image");
      setTimeout(() => setCurrentView("text"), 2500); // Image to text after 2.5 seconds
      setTimeout(() => setCurrentView("image"), 5000); // Text back to image after 5 seconds total
    };
    const interval = setInterval(cycle, 5000); // Repeat every 5 seconds
    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  const tabContent = {
    about: {
      title: "About Our System",
      points: [
        { icon: <FaInfoCircle />, title: "Simplified Leave", description: "Submit and approve leave requests in one click. Say goodbye to lengthy manual paperwork." },
        { icon: <FaCogs />, title: "Efficient HR", description: "Streamlined leave tracking helps HR teams focus more on people than process." },
        { icon: <FaListUl />, title: "Less Paperwork", description: "Eliminate physical forms with a digital-first approach. Save time and effort daily." },
        { icon: <FaThumbsUp />, title: "Anytime Access", description: "Access the platform securely from desktop or mobile — anytime, anywhere." },
        { icon: <FaEnvelope />, title: "Half/Full Leave", description: "Support for both half-day and full-day leave types built right in." },
      ],
    },
    features: {
      title: "Key Features",
      points: [
        { icon: <FaListUl />, title: "Instant Form", description: "Fill and submit leave requests instantly with a smart, responsive form." },
        { icon: <FaCogs />, title: "Admin Dashboard", description: "View requests, approvals, and balances in real time with powerful controls." },
        { icon: <FaInfoCircle />, title: "Leave History", description: "Track previous leaves with filters by date, type, or approval status." },
        { icon: <FaThumbsUp />, title: "Auto Balance", description: "Balances update automatically after each approval or rejection." },
        { icon: <FaEnvelope />, title: "Secure Access", description: "Role-based login ensures only authorized users access the right information." },
      ],
    },
    why: {
      title: "Why Choose Us?",
      points: [
        { icon: <FaThumbsUp />, title: "User Friendly", description: "Designed with simplicity in mind for fast onboarding and intuitive use." },
        { icon: <FaListUl />, title: "Paperless", description: "Embrace a sustainable approach with 100% digital leave management." },
        { icon: <FaCogs />, title: "Custom Rules", description: "Configure rules and policies that suit your organization's needs." },
        { icon: <FaInfoCircle />, title: "Cloud-based", description: "Stay connected and secure with our cloud-hosted infrastructure." },
        { icon: <FaPhoneAlt />, title: "Support", description: "Get responsive help through email or phone when you need it most." },
      ],
    },
    how: {
      title: "How It Works",
      points: [
        { icon: <FaEnvelope />, title: "Request", description: "Employees submit leave requests via web interface or mobile access." },
        { icon: <FaPhoneAlt />, title: "Notify", description: "Admins receive instant notifications for fast and informed decisions." },
        { icon: <FaThumbsUp />, title: "Approve", description: "Managers approve or reject with a single click from anywhere." },
        { icon: <FaListUl />, title: "Update", description: "System auto-updates leave balances with each approved entry." },
        { icon: <FaCogs />, title: "Payroll", description: "Export leave data for accurate and timely payroll processing." },
      ],
    },
    contact: {
      title: "Contact Us",
      points: [
        { icon: <FaEnvelope />, title: "Email", description: "Write to us at support@leavemanagement.com for queries or assistance." },
        { icon: <FaPhoneAlt />, title: "Phone", description: "Call us on +91 98765 43210 during working hours for support." },
        { icon: <FaInfoCircle />, title: "Office", description: "Visit our office at 123 Corporate Park, New Delhi, India." },
        { icon: <FaThumbsUp />, title: "Working Hours", description: "Available from Monday to Friday between 9 AM to 6 PM IST." },
      ],
    },
    follow: {
      title: "Follow Us",
      points: [
        { icon: <FaFacebook />, title: "Facebook", description: "Like our page at facebook.com/LeaveManagement to stay updated." },
        { icon: <FaTwitter />, title: "Twitter", description: "Follow @LeaveMgmt for tips, features, and announcements." },
        { icon: <FaLinkedin />, title: "LinkedIn", description: "Connect with us on LinkedIn: Leave Management System." },
      ],
    },
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        {currentView === "image" ? (
          <div className="hero-img slide-in">
            <img src={banner} alt="Leave Management" />
          </div>
        ) : (
          <div className="hero-text slide-in">
            <h1><strong>Welcome to Leave Management System.</strong></h1>
            <div className="info-points">
              <p><FaHandPointRight /> APPLY FOR LEAVE ONLINE EASILY.</p>
              <p><FaHandPointRight /> TRACK YOUR LEAVE BALANCE IN REAL-TIME.</p>
              <p><FaHandPointRight /> VIEW LEAVE HISTORY AND STATUS ANYTIME.</p>
              <p><FaHandPointRight /> GET APPROVAL NOTIFICATIONS INSTANTLY.</p>
              <p><FaHandPointRight /> ENSURES TRANSPARENCY AND EFFICIENCY IN LEAVE PROCESSING.</p>
            </div>
          </div>
        )}
      </section>

      {/* Tab Section */}
      <section className="tab-section">
        {/* Tab Buttons */}
        <div className="tabs">
          {Object.keys(tabContent).map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onMouseEnter={() => setActiveTab(tab)}
            >
              {tabContent[tab].title}
            </button>
          ))}
        </div>

        {/* Display Section */}
        <div className="tab-display">
          <div className="tab-card">
            {tabContent[activeTab].points.map((item, index) => (
              <div className="tab-item" key={index}>
                <div className="tab-icon-box">{item.icon}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <div className="workflow-section">
        <h2 style={{ color: "#00aaff" }}>Our Values</h2>
        <h1 style={{ color: "#333" }}>Delivering Reliable and Quality Leave Management Services</h1>
        <p style={{ color: "#666" }}>
          Ensuring clarity and visibility throughout the development process to enhance collaboration and efficiency. Our workflow is well organized and flexible at its core.
        </p>
        <div className="workflow-steps">
          <div className="workflow-step" style={{ borderColor: "#00aaff" }}>
            <h3>Discover</h3>
            <p>Assessing the Requirements</p>
          </div>
          <span className="workflow-arrow">→</span>
          <div className="workflow-step" style={{ borderColor: "#f4a261" }}>
            <h3>Define</h3>
            <p>Determining the scope and creating an SRS</p>
          </div>
          <span className="workflow-arrow">→</span>
          <div className="workflow-step" style={{ borderColor: "#2ecc71" }}>
            <h3>Design</h3>
            <p>System Design, UI/UX, Wireframing</p>
          </div>
          <span className="workflow-arrow">→</span>
          <div className="workflow-step" style={{ borderColor: "#00aaff" }}>
            <h3>Product Development</h3>
            <p>Coding APIs, Testing, Debuggings</p>
          </div>
          <span className="workflow-arrow">→</span>
          <div className="workflow-step" style={{ borderColor: "#e76f51" }}>
            <h3>Delivery</h3>
            <p>Maintenance and Support</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;