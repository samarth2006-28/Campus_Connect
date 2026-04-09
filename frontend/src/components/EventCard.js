import React from 'react';
import './EventCard.css';

const EventCard = ({ event, currentUser, onJoin, onDelete }) => {
  const isAttending = event.attendees?.some(id => id === currentUser?._id);
  const isOrganizer = event.organizer?._id === currentUser?._id;

  return (
    <div className="event-card">
      <div className="event-header">
        <h3>{event.title}</h3>
        {isOrganizer && (
          <button onClick={() => onDelete(event._id)} className="btn-delete">Delete</button>
        )}
      </div>
      <p className="event-description">{event.description}</p>
      <div className="event-details">
        <p>📅 {new Date(event.date).toLocaleString()}</p>
        <p>📍 {event.location}</p>
        <p>🏷️ {event.category}</p>
        <p>👤 Organizer: {event.organizer?.name}</p>
        <p>👥 Attendees: {event.attendees?.length || 0}</p>
      </div>
      {!isOrganizer && (
        <button
          onClick={() => onJoin(event._id)}
          className={`btn ${isAttending ? 'btn-secondary' : 'btn-primary'}`}
        >
          {isAttending ? 'Attending ✓' : 'Join Event'}
        </button>
      )}
    </div>
  );
};

export default EventCard;

