import React, { useState, useEffect } from 'react';
import LostFoundCard from '../components/LostFoundCard';
import { getLostFound, createLostFound, resolveLostFound, deleteLostFound } from '../services/api';
import './LostFound.css';

const LostFound = ({ currentUser }) => {
  const [items, setItems] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'lost',
    title: '',
    description: '',
    location: '',
    contact: ''
  });

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await getLostFound();
      setItems(data);
    } catch (error) {
      console.error('Error loading items:', error);
    }
  };

  const handleCreate = async () => {
    try {
      const newItem = await createLostFound({
        ...formData,
        postedBy: currentUser._id
      });
      setItems([newItem, ...items]);
      setFormData({ type: 'lost', title: '', description: '', location: '', contact: '' });
      setShowForm(false);
    } catch (error) {
      console.error('Error creating item:', error);
    }
  };

  const handleResolve = async (itemId) => {
    try {
      await resolveLostFound(itemId);
      loadItems();
    } catch (error) {
      console.error('Error resolving item:', error);
    }
  };

  const handleDelete = async (itemId) => {
    try {
      await deleteLostFound(itemId);
      setItems(items.filter(i => i._id !== itemId));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div className="container">
      <div className="lostfound-page">
        <div className="page-header">
          <h1>Lost & Found</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? 'Cancel' : 'Post Item'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h2>Post Lost/Found Item</h2>
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
            >
              <option value="lost">Lost</option>
              <option value="found">Found</option>
            </select>
            <input
              type="text"
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            />
            <input
              type="text"
              placeholder="Contact Info"
              value={formData.contact}
              onChange={(e) => setFormData({...formData, contact: e.target.value})}
            />
            <button onClick={handleCreate} className="btn btn-primary">Post</button>
          </div>
        )}

        <div className="lostfound-grid">
          {items.map(item => (
            <LostFoundCard
              key={item._id}
              item={item}
              currentUser={currentUser}
              onResolve={handleResolve}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LostFound;

