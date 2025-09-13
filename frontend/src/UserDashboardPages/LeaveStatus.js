import React, { useState, useEffect } from "react";
import "../style/UserLeaveStatus.css";
import UserSidebar from "../Sidebar/UserSidebar";
import axios from "axios";

const UserLeaveStatus = () => {
  const [search, setSearch] = useState("");
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId"); // login ke time save kiya tha

  // ✅ Backend se data fetch
  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5001/api/user/leave-status/${userId}`
        );

        if (res.data.success) {
          setLeaves(res.data.data);
        } else {
          setLeaves([]);
        }
      } catch (error) {
        console.error("Error fetching leave status:", error);
        setLeaves([]);
      } finally {
        setLoading(false);
      }
    };

    if (userId) fetchLeaves();
  }, [userId]);

  // ✅ Search filter
  const filteredLeaves = leaves.filter((leave) =>
    Object.values(leave).some((value) =>
      String(value).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <UserSidebar>
      <div className="leave-status-container">
        <h2>My Leave Status</h2>

        {/* Search Box */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by type, reason, or status..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Loader */}
        {loading ? (
          <p style={{ textAlign: "center", padding: "20px" }}>Loading...</p>
        ) : (
          <table className="leave-table">
            <thead>
              <tr>
                <th>Leave Type</th>
                <th>From</th>
                <th>To</th>
                <th>Total Days</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeaves.length > 0 ? (
                filteredLeaves.map((leave) => (
                  <tr key={leave.id}>
                    <td>{leave.leave_type}</td>
                    <td>{leave.from_date}</td>
                    <td>{leave.to_date}</td>
                    <td>{leave.total_days}</td>
                    <td>{leave.reason}</td>
                    <td className={`status ${leave.status.toLowerCase()}`}>
                      {leave.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "20px" }}>
                    No matching leaves found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </UserSidebar>
  );
};

export default UserLeaveStatus;
