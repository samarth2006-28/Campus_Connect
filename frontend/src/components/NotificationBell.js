import React, { useState } from 'react';
import './NotificationBell.css';

const NotificationBell = () => {
  const [notifications] = useState([
    { id: 1, message: 'New event: Tech Talk', time: '2h ago' },
    { id: 2, message: 'Someone commented on your post', time: '5h ago' }
  ]);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="notification-bell">
      <button onClick={() => setIsOpen(!isOpen)} className="bell-icon">
        🔔 {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
      </button>
      {isOpen && (
        <div className="notification-dropdown">
          {notifications.length === 0 ? (
            <div className="notification-item">No notifications</div>
          ) : (
            notifications.map(notif => (
              <div key={notif.id} className="notification-item">
                <div>{notif.message}</div>
                <small>{notif.time}</small>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;

