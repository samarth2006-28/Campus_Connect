import React, { useState, useEffect } from 'react';
import { getUser, updateUser } from '../services/api';
import './Profile.css';

const Profile = ({ currentUser }) => {
  const [user, setUser] = useState(currentUser);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    department: '',
    year: '',
    bio: ''
  });

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const data = await getUser(currentUser._id);
      setUser(data);
      setFormData({
        name: data.name || '',
        email: data.email || '',
        studentId: data.studentId || '',
        department: data.department || '',
        year: data.year || '',
        bio: data.bio || ''
      });
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const handleUpdate = async () => {
    try {
      const updated = await updateUser(currentUser._id, formData);
      setUser(updated);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  return (
    <div className="container">
      <div className="profile-page">
        <div className="profile-header">
          <div className="avatar-large">{user?.name?.[0] || 'U'}</div>
          <h1>{user?.name}</h1>
          <button onClick={() => setIsEditing(!isEditing)} className="btn btn-primary">
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {isEditing ? (
          <div className="card">
            <h2>Edit Profile</h2>
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <input
              type="text"
              placeholder="Student ID"
              value={formData.studentId}
              onChange={(e) => setFormData({...formData, studentId: e.target.value})}
            />
            <input
              type="text"
              placeholder="Department"
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
            />
            <input
              type="text"
              placeholder="Year"
              value={formData.year}
              onChange={(e) => setFormData({...formData, year: e.target.value})}
            />
            <textarea
              placeholder="Bio"
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
            />
            <button onClick={handleUpdate} className="btn btn-primary">Save Changes</button>
          </div>
        ) : (
          <div className="card">
            <h2>Profile Information</h2>
            <div className="profile-info">
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Student ID:</strong> {user?.studentId}</p>
              <p><strong>Department:</strong> {user?.department}</p>
              <p><strong>Year:</strong> {user?.year}</p>
              <p><strong>Bio:</strong> {user?.bio || 'No bio yet'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;

