const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const Event = require('../models/Event');
const LostFound = require('../models/LostFound');
const StudyGroup = require('../models/StudyGroup');
const User = require('../models/User');

// Get dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const stats = {
      totalUsers: await User.countDocuments(),
      totalPosts: await Post.countDocuments(),
      totalEvents: await Event.countDocuments(),
      totalLostFound: await LostFound.countDocuments(),
      totalStudyGroups: await StudyGroup.countDocuments(),
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete any post
router.delete('/posts/:id', async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: 'Post deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete any event
router.delete('/events/:id', async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

