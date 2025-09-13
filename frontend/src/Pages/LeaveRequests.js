import React, { useState, useEffect } from 'react';
import AdminSidebar from "../components/AdminSidebar";
import '../style/LeaveRequest.css';
import axios from 'axios';

function LeaveRequestPage() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 6;

  // ✅ Backend se leave requests fetch
  const fetchLeaveRequests = async () => {
  try {
    const res = await axios.get("http://localhost:5001/api/admin/leave-requests");
    const formattedData = res.data.map(item => ({
      id: item.id,
      employeeName: item.name,
      employeeId: item.user_id,
      leaveType: item.leave_type,
      fromDate: item.from_date,
      toDate: item.to_date,
      totalDays: item.total_days || 0,
      email: item.email || '',
      contact: item.contact || '',
      reason: item.reason,
      status: item.status || 'Pending', // ✅ Use backend status
    }));
    setRequests(formattedData);
  } catch (err) {
    console.error("Error fetching leave requests:", err);
  }
};

  useEffect(() => {
    fetchLeaveRequests();
  }, []);

  // ✅ Status change handler (Backend update ke saath)
  const handleStatusChange = async (id, newStatus) => {
    try {
      const selectedRequest = requests.find(req => req.id === id);

      await axios.post("http://localhost:5001/api/admin/update-leave-status", {
        leave_id: selectedRequest.id,
        user_id: selectedRequest.employeeId,
        name: selectedRequest.employeeName,
        leave_type: selectedRequest.leaveType,
        from_date: selectedRequest.fromDate,
        to_date: selectedRequest.toDate,
        total_days: selectedRequest.totalDays,
        email: selectedRequest.email,
        contact: selectedRequest.contact,
        reason: selectedRequest.reason,
        status: newStatus
      });

      const updated = requests.map((req) =>
        req.id === id ? { ...req, status: newStatus } : req
      );
      setRequests(updated);

    } catch (err) {
      console.error("Error updating leave status:", err);
    }
  };

  const filteredRequests = filter === 'All'
    ? requests
    : requests.filter(req => req.status === filter);

  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = filteredRequests.slice(indexOfFirstRow, indexOfLastRow);

  const totalPages = Math.ceil(filteredRequests.length / rowsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <AdminSidebar>
      <div className="leave-request-page">
        <h2>Leave Requests</h2>

        {/* ✅ Filter dropdown */}
        <div className="filters">
          <select value={filter} onChange={(e) => {
            setFilter(e.target.value);
            setCurrentPage(1);
          }}>
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        {/* ✅ Requests table */}
        <table className="request-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>ID</th>
              <th>Leave Type</th>
              <th>From</th>
              <th>To</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {currentRows.map((req) => (
              <tr key={req.id}>
                <td>{req.employeeName}</td>
                <td>{req.employeeId}</td>
                <td>{req.leaveType}</td>
                <td>{req.fromDate}</td>
                <td>{req.toDate}</td>
                <td>{req.reason}</td>
                <td className={`status ${req.status.toLowerCase()}`}>{req.status}</td>
                <td>
                  {req.status === 'Pending' && (
                    <>
                      <button
                        onClick={() => handleStatusChange(req.id, 'Approved')}
                        className="approve-btn"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(req.id, 'Rejected')}
                        className="reject-btn"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {(req.status === 'Approved' || req.status === 'Rejected') && <span>-</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ✅ Pagination buttons */}
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => paginate(index + 1)}
              className={currentPage === index + 1 ? "active" : ""}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </AdminSidebar>
  );
}

export default LeaveRequestPage;
