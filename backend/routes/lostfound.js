const express = require('express');
const router = express.Router();
const LostFound = require('../models/LostFound');

// Get all lost & found items
router.get('/', async (req, res) => {
  try {
    const items = await LostFound.find().populate('postedBy', 'name avatar').sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create lost/found item
router.post('/', async (req, res) => {
  try {
    const item = new LostFound(req.body);
    await item.save();
    await item.populate('postedBy', 'name avatar');
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Mark as resolved
router.put('/:id/resolve', async (req, res) => {
  try {
    const item = await LostFound.findByIdAndUpdate(req.params.id, { isResolved: true }, { new: true });
    res.json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete item
router.delete('/:id', async (req, res) => {
  try {
    await LostFound.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

