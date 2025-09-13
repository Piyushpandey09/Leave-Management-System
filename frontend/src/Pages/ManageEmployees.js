import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import AdminSidebar from "../components/AdminSidebar";
import "../style/ManageEmployees.css";

const ManageEmployees = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Piyush Pandey", email: "piyush@example.com", empId: "EMP001", post: "Software Developer" },
    { id: 2, name: "Karan Singh", email: "karan@example.com", empId: "EMP002", post: "Frontend Developer" },
    { id: 3, name: "Anjali Sharma", email: "anjali@example.com", empId: "EMP003", post: "UI/UX Designer" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [showApprovalPopup, setShowApprovalPopup] = useState(false);
  const [pendingUsers, setPendingUsers] = useState([]);

  const handleUserApproval = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/pending-users");
      const data = await res.json();
      setPendingUsers(data);
      setShowApprovalPopup(true);
    } catch (err) {
      alert("Failed to fetch pending users.");
    }
  };

  const handleApproveUser = async (userId) => {
    try {
      const res = await fetch(`http://localhost:5001/api/approve-user/${userId}`, { method: "PUT" });
      const result = await res.json();
      alert(result.message);
      setPendingUsers(pendingUsers.filter((u) => u.user_id !== userId));
    } catch {
      alert("Failed to approve user.");
    }
  };

  const handleDelete = (id) => {
    const emp = employees.find((e) => e.id === id);
    if (window.confirm(`Delete ${emp.name}?`)) {
      setEmployees(employees.filter((e) => e.id !== id));
    }
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.empId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AdminSidebar>
      <div className="manage-employees-container">
        <h2>Manage Employees</h2>

        <div className="top-actions">
          <input
            type="text"
            placeholder="Search by name, email or ID"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button onClick={handleUserApproval} className="approval-btn">
            User Approval
          </button>
        </div>

        <table className="employee-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Employee ID</th>
              <th>Post</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.empId}</td>
                <td><span className={`badge ${emp.post.replace(" ", "-").toLowerCase()}`}>{emp.post}</span></td>
                <td>
                  <button className="edit-btn"><FaEdit /></button>
                  <button className="delete-btn" onClick={() => handleDelete(emp.id)}><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {showApprovalPopup && (
          <div className="employee-form-overlay">
            <div className="employee-form-popup">
              <h3>Pending User Approvals</h3>

              {pendingUsers.length > 0 ? (
                <table className="approval-table">
                  <thead>
                    <tr>
                      <th>User ID</th>
                      <th>Name</th>
                      <th>Mobile</th>
                      <th>Gmail</th>
                      <th>Post</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingUsers.map((user, idx) => (
                      <tr key={idx}>
                        <td>{user.user_id}</td>
                        <td>{user.name}</td>
                        <td>{user.mobile_number}</td>
                        <td>{user.gmail_address}</td>
                        <td>{user.post}</td>
                        <td>
                          <button className="approve-btn" onClick={() => handleApproveUser(user.user_id)}>Approve</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No pending users found.</p>
              )}

              <button className="cancel-btn" onClick={() => setShowApprovalPopup(false)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </AdminSidebar>
  );
};

export default ManageEmployees;
