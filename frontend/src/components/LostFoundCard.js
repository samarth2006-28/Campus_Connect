import React from 'react';
import './LostFoundCard.css';

const LostFoundCard = ({ item, currentUser, onResolve, onDelete }) => {
  const isOwner = item.postedBy?._id === currentUser?._id;

  return (
    <div className={`lostfound-card ${item.isResolved ? 'resolved' : ''}`}>
      <div className="card-header">
        <span className={`badge ${item.type}`}>{item.type.toUpperCase()}</span>
        {item.isResolved && <span className="badge resolved-badge">RESOLVED</span>}
        {isOwner && (
          <button onClick={() => onDelete(item._id)} className="btn-delete">Delete</button>
        )}
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="card-details">
        <p>📍 {item.location}</p>
        <p>📞 {item.contact}</p>
        <p>👤 Posted by: {item.postedBy?.name}</p>
      </div>
      {isOwner && !item.isResolved && (
        <button onClick={() => onResolve(item._id)} className="btn btn-primary">
          Mark as Resolved
        </button>
      )}
    </div>
  );
};

export default LostFoundCard;

