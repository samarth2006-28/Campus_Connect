import React from 'react';
import { Link } from 'react-router-dom';
import NotificationBell from './NotificationBell';
import './Navbar.css';

const Navbar = ({ currentUser }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">CampusConnect</Link>
        <div className="navbar-links">
          <Link to="/">Feed</Link>
          <Link to="/events">Events</Link>
          <Link to="/lostfound">Lost & Found</Link>
          <Link to="/studygroups">Study Groups</Link>
          <Link to="/messages">Messages</Link>
          <Link to="/profile">Profile</Link>
          {currentUser?.isAdmin && <Link to="/admin">Admin</Link>}
          <NotificationBell />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

