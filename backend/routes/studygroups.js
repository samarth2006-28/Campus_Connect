const express = require('express');
const router = express.Router();
const StudyGroup = require('../models/StudyGroup');

// Get all study groups
router.get('/', async (req, res) => {
  try {
    const groups = await StudyGroup.find().populate('creator members', 'name avatar').sort({ createdAt: -1 });
    res.json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create study group
router.post('/', async (req, res) => {
  try {
    const group = new StudyGroup(req.body);
    group.members.push(group.creator);
    await group.save();
    await group.populate('creator members', 'name avatar');
    res.status(201).json(group);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Join study group
router.put('/:id/join', async (req, res) => {
  try {
    const group = await StudyGroup.findById(req.params.id);
    const userId = req.body.userId;
    
    if (group.members.length >= group.maxMembers) {
      return res.status(400).json({ error: 'Group is full' });
    }
    
    if (!group.members.includes(userId)) {
      group.members.push(userId);
      await group.save();
    }
    
    await group.populate('members', 'name avatar');
    res.json(group);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete study group
router.delete('/:id', async (req, res) => {
  try {
    await StudyGroup.findByIdAndDelete(req.params.id);
    res.json({ message: 'Study group deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

