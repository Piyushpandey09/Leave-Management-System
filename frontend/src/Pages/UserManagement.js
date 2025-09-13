import React, { useState } from 'react';
import AdminSidebar from "../components/AdminSidebar";
import '../style/UserManagement.css';

const dummyUsers = [
  { id: 1, name: 'Piyush Pandey', email: 'piyush@gmail.com', role: 'Admin', status: 'Active', avatar: 'https://i.pravatar.cc/150?img=1' },
  { id: 2, name: 'Anjali Mehta', email: 'anjali@company.com', role: 'Employee', status: 'Inactive', avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'Rahul Verma', email: 'rahul@company.com', role: 'Employee', status: 'Active', avatar: 'https://i.pravatar.cc/150?img=3' },
  // Add more dummy data as needed
];

const ITEMS_PER_PAGE = 4;

function UserManagement() {
  const [users, setUsers] = useState(dummyUsers);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [filter, setFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ id: null, name: '', email: '', role: 'Employee', status: 'Active', avatar: '' });
  const [currentPage, setCurrentPage] = useState(1);

  const toggleStatus = (id) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === id
          ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' }
          : user
      )
    );
  };

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Role', 'Status'];
    const rows = users.map(u => [u.name, u.email, u.role, u.status]);
    let csv = headers.join(',') + '\n' + rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'user_data.csv';
    link.click();
  };

  const filteredUsers = filter === 'All' ? users : users.filter(u => u.role === filter);
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleSelectUser = (id) => {
    setSelectedUsers(prev =>
      prev.includes(id) ? prev.filter(uid => uid !== id) : [...prev, id]
    );
  };

  const handleBulkAction = (action) => {
    if (action === 'delete') {
      setUsers(prev => prev.filter(u => !selectedUsers.includes(u.id)));
    } else {
      setUsers(prev =>
        prev.map(user =>
          selectedUsers.includes(user.id) ? { ...user, status: action === 'activate' ? 'Active' : 'Inactive' } : user
        )
      );
    }
    setSelectedUsers([]);
  };

  const openModal = (user = null) => {
    setModalData(user || { id: null, name: '', email: '', role: 'Employee', status: 'Active', avatar: '' });
    setModalOpen(true);
  };

  const saveUser = () => {
    if (modalData.id) {
      // Update
      setUsers(prev => prev.map(u => u.id === modalData.id ? modalData : u));
    } else {
      // Add
      setUsers(prev => [...prev, { ...modalData, id: Date.now() }]);
    }
    setModalOpen(false);
  };

  return (
    <AdminSidebar>
 
    <div className="user-management">
      <h2>User Management</h2>

      <div className="user-controls">
        <select onChange={(e) => setFilter(e.target.value)} value={filter}>
          <option value="All">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Employee">Employee</option>
        </select>

        <button onClick={() => handleBulkAction('activate')}>Activate</button>
        <button onClick={() => handleBulkAction('deactivate')}>Deactivate</button>

        <button onClick={exportCSV}>Export CSV</button>
      </div>

      <div className="user-grid">
        {paginatedUsers.map(user => (
          <div key={user.id} className="user-card">
            <input type="checkbox" checked={selectedUsers.includes(user.id)} onChange={() => handleSelectUser(user.id)} />
            <img src={user.avatar || 'https://i.pravatar.cc/150'} alt="Avatar" className="avatar" />
            <h4>{user.name}</h4>
            <p>{user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p className={`status ${user.status.toLowerCase()}`}>Status: {user.status}</p>
            <div className="card-actions">
              <button onClick={() => toggleStatus(user.id)} className={user.status === 'Active' ? 'deactivate' : 'activate'}>
                {user.status === 'Active' ? 'Deactivate' : 'Activate'}
              </button>
              <button onClick={() => openModal(user)} className="edit-btn">Edit</button>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} className={currentPage === i + 1 ? 'active' : ''} onClick={() => setCurrentPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <div className="user-modal">
            <h3>{modalData.id ? 'Edit User' : 'Add New User'}</h3>
            <input placeholder="Name" value={modalData.name} onChange={e => setModalData({ ...modalData, name: e.target.value })} />
            <input placeholder="Email" value={modalData.email} onChange={e => setModalData({ ...modalData, email: e.target.value })} />
            <select value={modalData.role} onChange={e => setModalData({ ...modalData, role: e.target.value })}>
              <option value="Employee">Employee</option>
              <option value="Admin">Admin</option>
            </select>
            <input placeholder="Avatar URL" value={modalData.avatar} onChange={e => setModalData({ ...modalData, avatar: e.target.value })} />
            <button onClick={saveUser}>Save</button>
            <button className="close-btn" onClick={() => setModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
    </AdminSidebar>
 
  );
}

export default UserManagement;
