import React, { useState, useEffect } from 'react';
import StudyGroupCard from '../components/StudyGroupCard';
import { getStudyGroups, createStudyGroup, joinStudyGroup, deleteStudyGroup } from '../services/api';
import './StudyGroups.css';

const StudyGroups = ({ currentUser }) => {
  const [groups, setGroups] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    description: '',
    maxMembers: 10,
    meetingTime: '',
    location: ''
  });

  useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    try {
      const data = await getStudyGroups();
      setGroups(data);
    } catch (error) {
      console.error('Error loading groups:', error);
    }
  };

  const handleCreate = async () => {
    try {
      const newGroup = await createStudyGroup({
        ...formData,
        creator: currentUser._id
      });
      setGroups([newGroup, ...groups]);
      setFormData({ name: '', subject: '', description: '', maxMembers: 10, meetingTime: '', location: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error creating group:', error);
    }
  };

  const handleJoin = async (groupId) => {
    try {
      await joinStudyGroup(groupId, { userId: currentUser._id });
      loadGroups();
    } catch (error) {
      console.error('Error joining group:', error);
    }
  };

  const handleDelete = async (groupId) => {
    try {
      await deleteStudyGroup(groupId);
      setGroups(groups.filter(g => g._id !== groupId));
    } catch (error) {
      console.error('Error deleting group:', error);
    }
  };

  return (
    <div className="container">
      <div className="studygroups-page">
        <div className="page-header">
          <h1>Study Groups</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? 'Cancel' : 'Create Group'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h2>Create Study Group</h2>
            <input
              type="text"
              placeholder="Group Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input
              type="text"
              placeholder="Subject"
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
            <input
              type="number"
              placeholder="Max Members"
              value={formData.maxMembers}
              onChange={(e) => setFormData({...formData, maxMembers: parseInt(e.target.value)})}
            />
            <input
              type="text"
              placeholder="Meeting Time"
              value={formData.meetingTime}
              onChange={(e) => setFormData({...formData, meetingTime: e.target.value})}
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
            <button onClick={handleCreate} className="btn btn-primary">Create</button>
          </div>
        )}

        <div className="groups-grid">
          {groups.map(group => (
            <StudyGroupCard
              key={group._id}
              group={group}
              currentUser={currentUser}
              onJoin={handleJoin}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyGroups;

