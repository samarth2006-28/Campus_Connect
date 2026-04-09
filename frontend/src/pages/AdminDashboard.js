import React, { useState, useEffect } from 'react';
import { getAdminStats, deletePost, deleteEvent } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = ({ currentUser }) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (currentUser?.isAdmin) {
      loadStats();
    }
  }, [currentUser]);

  const loadStats = async () => {
    try {
      const data = await getAdminStats();
      setStats(data);
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  if (!currentUser?.isAdmin) {
    return (
      <div className="container">
        <div className="card">
          <h2>Access Denied</h2>
          <p>You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="admin-dashboard">
        <h1>Admin Dashboard</h1>
        {stats && (
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-number">{stats.totalUsers}</p>
            </div>
            <div className="stat-card">
              <h3>Total Posts</h3>
              <p className="stat-number">{stats.totalPosts}</p>
            </div>
            <div className="stat-card">
              <h3>Total Events</h3>
              <p className="stat-number">{stats.totalEvents}</p>
            </div>
            <div className="stat-card">
              <h3>Lost & Found Items</h3>
              <p className="stat-number">{stats.totalLostFound}</p>
            </div>
            <div className="stat-card">
              <h3>Study Groups</h3>
              <p className="stat-number">{stats.totalStudyGroups}</p>
            </div>
          </div>
        )}
        <div className="card">
          <h2>Admin Actions</h2>
          <p>Use the API endpoints to manage content:</p>
          <ul>
            <li>DELETE /api/admin/posts/:id - Delete any post</li>
            <li>DELETE /api/admin/events/:id - Delete any event</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

