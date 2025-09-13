// src/pages/admin/LeaveHistory.js
import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import AdminSidebar from "../components/AdminSidebar";
import "../style/LeaveHistory.css";

const LeaveHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [fromDateFilter, setFromDateFilter] = useState(null);
  const [toDateFilter, setToDateFilter] = useState(null);

  const clearAllFilters = () => {
    setSearchTerm('');
    setStatusFilter('');
    setTypeFilter('');
    setFromDateFilter(null);
    setToDateFilter(null);
  };

  const leaveData = [
    {
      id: 1,
      employeeId: 'EMP001',
      name: 'Piyush Pandey',
      type: 'Sick Leave',
      fromDate: '2025-07-10',
      toDate: '2025-07-12',
      status: 'Approved',
      appliedOn: '2025-07-09',
      remarks: 'Fever',
    },
    {
      id: 2,
      employeeId: 'EMP002',
      name: 'Aman Verma',
      type: 'Casual Leave',
      fromDate: '2025-07-15',
      toDate: '2025-07-16',
      status: 'Pending',
      appliedOn: '2025-07-14',
      remarks: 'Family function',
    },
    {
      id: 3,
      employeeId: 'EMP003',
      name: 'Neha Sharma',
      type: 'Earned Leave',
      fromDate: '2025-07-05',
      toDate: '2025-07-10',
      status: 'Rejected',
      appliedOn: '2025-07-04',
      remarks: 'Travel',
    },
    // Add more rows as needed
  ];

  const filteredData = leaveData.filter(item => {
    const nameMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const statusMatch = statusFilter ? item.status === statusFilter : true;
    const typeMatch = typeFilter ? item.type === typeFilter : true;

    const appliedDate = new Date(item.appliedOn);
    const fromMatch = fromDateFilter ? appliedDate >= fromDateFilter : true;
    const toMatch = toDateFilter ? appliedDate <= toDateFilter : true;

    return nameMatch && statusMatch && typeMatch && fromMatch && toMatch;
  });

  return (
   <AdminSidebar>
 
    <div className="leave-history-page">
      <h2>Leave History</h2>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by employee name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Status</option>
          <option value="Approved">Approved</option>
          <option value="Pending">Pending</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="">All Leave Types</option>
          <option value="Sick Leave">Sick Leave</option>
          <option value="Casual Leave">Casual Leave</option>
          <option value="Earned Leave">Earned Leave</option>
        </select>

        <div className="date-range">
          <label>From:</label>
          <DatePicker
            selected={fromDateFilter}
            onChange={(date) => setFromDateFilter(date)}
            placeholderText="From Date"
            dateFormat="yyyy-MM-dd"
            maxDate={toDateFilter || new Date()}
          />
          <label>To:</label>
          <DatePicker
            selected={toDateFilter}
            onChange={(date) => setToDateFilter(date)}
            placeholderText="To Date"
            dateFormat="yyyy-MM-dd"
            minDate={fromDateFilter}
          />
        </div>

        <button className="clear-btn" onClick={clearAllFilters}>Clear Filters</button>
      </div>

      <table className="history-table">
        <thead>
          <tr>
            <th>Emp ID</th>
            <th>Name</th>
            <th>Leave Type</th>
            <th>From</th>
            <th>To</th>
            <th>Applied On</th>
            <th>Status</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map(item => (
              <tr key={item.id}>
                <td>{item.employeeId}</td>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>{item.fromDate}</td>
                <td>{item.toDate}</td>
                <td>{item.appliedOn}</td>
                <td>
                  <span className={`status-tag ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
                <td>{item.remarks}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" style={{ textAlign: 'center' }}>No matching records</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
   </AdminSidebar>
 
  );
};

export default LeaveHistory;
