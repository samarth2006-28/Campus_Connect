import React, { useState, useEffect } from 'react';
import { getUsers, getMessages, sendMessage } from '../services/api';
import './Messages.css';

const Messages = ({ currentUser }) => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    if (selectedUser) {
      loadMessages(selectedUser._id);
    }
  }, [selectedUser]);

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data.filter(u => u._id !== currentUser._id));
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const loadMessages = async (otherUserId) => {
    try {
      const data = await getMessages(currentUser._id, otherUserId);
      setMessages(data);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedUser) return;

    try {
      await sendMessage({
        sender: currentUser._id,
        receiver: selectedUser._id,
        content: messageText
      });
      setMessageText('');
      loadMessages(selectedUser._id);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="container">
      <div className="messages-page">
        <h1>Messages</h1>
        <div className="messages-container">
          <div className="users-list">
            <h3>Users</h3>
            {users.map(user => (
              <div
                key={user._id}
                className={`user-item ${selectedUser?._id === user._id ? 'active' : ''}`}
                onClick={() => setSelectedUser(user)}
              >
                <div className="avatar">{user.name[0]}</div>
                <div>
                  <strong>{user.name}</strong>
                  <small>{user.email}</small>
                </div>
              </div>
            ))}
          </div>
          <div className="messages-area">
            {selectedUser ? (
              <>
                <div className="messages-header">
                  <h3>{selectedUser.name}</h3>
                </div>
                <div className="messages-list">
                  {messages.map(msg => (
                    <div
                      key={msg._id}
                      className={`message ${msg.sender._id === currentUser._id ? 'sent' : 'received'}`}
                    >
                      <div className="message-content">{msg.content}</div>
                      <small>{new Date(msg.createdAt).toLocaleTimeString()}</small>
                    </div>
                  ))}
                </div>
                <div className="message-input">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button onClick={handleSendMessage} className="btn btn-primary">Send</button>
                </div>
              </>
            ) : (
              <div className="no-selection">Select a user to start messaging</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;

