import React, { useState, useEffect } from "react";
import "../style/UserApplyLeave.css";
import UserSidebar from "../Sidebar/UserSidebar";

const ApplyLeave = () => {
  const [userId, setUserId] = useState("");
  const [submittedLeaves, setSubmittedLeaves] = useState([]);
  const [leaveData, setLeaveData] = useState({
    userId: "",
    name: "",
    leaveType: "",
    fromDate: "",
    toDate: "",
    totalDays: "",
    gmail: "",
    contact: "",
    reason: "",
  });

  // ✅ Load userId from localStorage on mount
  useEffect(() => {
    const id = localStorage.getItem("userId");
    if (id) {
      setUserId(id);
      setLeaveData((prev) => ({ ...prev, userId: id }));
    }
  }, []);

  // ✅ Fetch leaves once userId is loaded
  useEffect(() => {
    if (userId) {
      fetchSubmittedLeaves();
    }
  }, [userId]);

  const fetchSubmittedLeaves = async () => {
    try {
      // ✅ Make sure URL matches your backend route
      const res = await fetch(`http://localhost:5001/api/user/user/${userId}`);
      const data = await res.json();
      setSubmittedLeaves(data); // ✅ Update leave list after fetch
    } catch (err) {
      console.error("Error fetching leave data:", err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedData = { ...leaveData, [name]: value };

    // ✅ Automatically calculate total days if dates are valid
    if (name === "fromDate" || name === "toDate") {
      const from = new Date(updatedData.fromDate);
      const to = new Date(updatedData.toDate);
      if (!isNaN(from) && !isNaN(to) && to >= from) {
        const diff = Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1;
        updatedData.totalDays = diff;
      } else {
        updatedData.totalDays = "";
      }
    }

    setLeaveData(updatedData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5001/api/user/apply-leave", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: leaveData.userId,
          name: leaveData.name,
          leave_type: leaveData.leaveType,
          from_date: leaveData.fromDate,
          to_date: leaveData.toDate,
          total_days: leaveData.totalDays,
          email: leaveData.gmail, // ✅ Backend expects this key
          contact: leaveData.contact,
          reason: leaveData.reason,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Leave request submitted!");

        // ✅ Immediately re-fetch the updated data from backend
        fetchSubmittedLeaves();

        // ✅ Reset form after successful submission
        setLeaveData({
          userId,
          name: "",
          leaveType: "",
          fromDate: "",
          toDate: "",
          totalDays: "",
          gmail: "",
          contact: "",
          reason: "",
        });
      } else {
        alert(`❌ Error: ${data.error || "Submission failed"}`);
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("❌ Server error, try again later.");
    }
  };

  return (
    <UserSidebar>
      <div className="apply-leave-container">
        <h2 className="apply-leave-heading">📝 Apply for Leave</h2>
        <form className="apply-leave-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User ID:</label>
            <input type="text" name="userId" value={leaveData.userId} readOnly />
          </div>

          <div className="form-group">
            <label>Name:</label>
            <input type="text" name="name" value={leaveData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Leave Type:</label>
            <select name="leaveType" value={leaveData.leaveType} onChange={handleChange} required>
              <option value="">-- Select Leave Type --</option>
              <option value="Casual Leave">Casual Leave</option>
              <option value="Sick Leave">Sick Leave</option>
              <option value="Earned Leave">Earned Leave</option>
              <option value="Maternity Leave">Maternity Leave</option>
            </select>
          </div>

          <div className="form-group">
            <label>From Date:</label>
            <input type="date" name="fromDate" value={leaveData.fromDate} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>To Date:</label>
            <input type="date" name="toDate" value={leaveData.toDate} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Total Days:</label>
            <input type="text" name="totalDays" value={leaveData.totalDays} readOnly />
          </div>

          <div className="form-group">
            <label>Gmail:</label>
            <input type="email" name="gmail" value={leaveData.gmail} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Contact Number:</label>
            <input type="text" name="contact" value={leaveData.contact} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Reason:</label>
            <textarea name="reason" rows="3" value={leaveData.reason} onChange={handleChange} required />
          </div>

          <button type="submit" className="submit-btn">Submit Request</button>
        </form>

        {/* ✅ Persistently display user's submitted leave data below */}
        {submittedLeaves.length > 0 && (
          <div className="submitted-leave">
            <h5>📋 Your Submitted Leaves</h5>
            <table className="leave-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Leave Type</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Total Days</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Reason</th>
                </tr>
              </thead>
              <tbody>
                {submittedLeaves.map((leave, idx) => (
                  <tr key={idx}>
                    <td>{leave.name}</td>
                    <td>{leave.leave_type}</td>
                    <td>{leave.from_date?.split("T")[0]}</td>
                    <td>{leave.to_date?.split("T")[0]}</td>
                    <td>{leave.total_days}</td>
                    <td>{leave.email}</td>
                    <td>{leave.contact}</td>
                    <td>{leave.reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </UserSidebar>
  );
};

export default ApplyLeave;
