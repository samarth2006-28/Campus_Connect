import React, { useState, useEffect } from 'react';
import EventCard from '../components/EventCard';
import { getEvents, createEvent, joinEvent, deleteEvent } from '../services/api';
import './Events.css';

const Events = ({ currentUser }) => {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    category: ''
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const data = await getEvents();
      setEvents(data);
    } catch (error) {
      console.error('Error loading events:', error);
    }
  };

  const handleCreateEvent = async () => {
    try {
      const newEvent = await createEvent({
        ...formData,
        organizer: currentUser._id
      });
      setEvents([...events, newEvent]);
      setFormData({ title: '', description: '', date: '', location: '', category: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error creating event:', error);
    }
  };

  const handleJoin = async (eventId) => {
    try {
      await joinEvent(eventId, { userId: currentUser._id });
      loadEvents();
    } catch (error) {
      console.error('Error joining event:', error);
    }
  };

  const handleDelete = async (eventId) => {
    try {
      await deleteEvent(eventId);
      setEvents(events.filter(e => e._id !== eventId));
    } catch (error) {
      console.error('Error deleting event:', error);
    }
  };

  return (
    <div className="container">
      <div className="events-page">
        <div className="page-header">
          <h1>Events</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? 'Cancel' : 'Create Event'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h2>Create New Event</h2>
            <input
              type="text"
              placeholder="Event Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
            <input
              type="datetime-local"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            />
            <button onClick={handleCreateEvent} className="btn btn-primary">Create</button>
          </div>
        )}

        <div className="events-grid">
          {events.map(event => (
            <EventCard
              key={event._id}
              event={event}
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

export default Events;

