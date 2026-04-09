import React from 'react';
import './StudyGroupCard.css';

const StudyGroupCard = ({ group, currentUser, onJoin, onDelete }) => {
  const isMember = group.members?.some(m => m._id === currentUser?._id);
  const isCreator = group.creator?._id === currentUser?._id;
  const isFull = group.members?.length >= group.maxMembers;

  return (
    <div className="studygroup-card">
      <div className="card-header">
        <h3>{group.name}</h3>
        {isCreator && (
          <button onClick={() => onDelete(group._id)} className="btn-delete">Delete</button>
        )}
      </div>
      <div className="card-details">
        <p>📚 Subject: {group.subject}</p>
        <p>{group.description}</p>
        <p>👥 Members: {group.members?.length || 0}/{group.maxMembers}</p>
        <p>⏰ Meeting: {group.meetingTime}</p>
        <p>📍 Location: {group.location}</p>
        <p>👤 Creator: {group.creator?.name}</p>
      </div>
      {!isCreator && (
        <button
          onClick={() => onJoin(group._id)}
          disabled={isMember || isFull}
          className={`btn ${isMember ? 'btn-secondary' : 'btn-primary'}`}
        >
          {isMember ? 'Member ✓' : isFull ? 'Full' : 'Join Group'}
        </button>
      )}
    </div>
  );
};

export default StudyGroupCard;

