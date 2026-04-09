import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Feed from './pages/Feed';
import Events from './pages/Events';
import LostFound from './pages/LostFound';
import StudyGroups from './pages/StudyGroups';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Set a default user for demo (no login)
    setCurrentUser({
      _id: '507f1f77bcf86cd799439011',
      name: 'John Doe',
      email: 'john@campus.edu',
      studentId: 'STU001',
      department: 'Computer Science',
      year: '3rd Year',
      isAdmin: true
    });
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar currentUser={currentUser} />
        <Routes>
          <Route path="/" element={<Feed currentUser={currentUser} />} />
          <Route path="/events" element={<Events currentUser={currentUser} />} />
          <Route path="/lostfound" element={<LostFound currentUser={currentUser} />} />
          <Route path="/studygroups" element={<StudyGroups currentUser={currentUser} />} />
          <Route path="/messages" element={<Messages currentUser={currentUser} />} />
          <Route path="/profile" element={<Profile currentUser={currentUser} />} />
          <Route path="/admin" element={<AdminDashboard currentUser={currentUser} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

