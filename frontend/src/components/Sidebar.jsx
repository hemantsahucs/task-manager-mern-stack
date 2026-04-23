import React from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const FILTERS = [
  { key: 'all', label: 'All Tasks', icon: '📋' },
  { key: 'pending', label: 'Pending', icon: '⏳' },
  { key: 'completed', label: 'Completed', icon: '✅' },
];

export default function Sidebar({ activeFilter, onFilterChange, counts }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">✅</div>
        <h2>Taskmanager</h2>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">Views</p>
        {FILTERS.map(f => (
          <button
            key={f.key}
            className={`sidebar-item ${activeFilter === f.key ? 'active' : ''}`}
            onClick={() => onFilterChange(f.key)}
          >
            <span>{f.icon}</span>
            <span>{f.label}</span>
            {counts?.[f.key] !== undefined && (
              <span className="badge">{counts[f.key]}</span>
            )}
          </button>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">{initials}</div>
          <div className="user-details">
            <p className="user-name">{user?.name}</p>
            <p className="user-email">{user?.email}</p>
          </div>
        </div>
        <button className="sidebar-item" onClick={handleLogout} style={{ width: '100%' }}>
          <span>🚪</span>
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
