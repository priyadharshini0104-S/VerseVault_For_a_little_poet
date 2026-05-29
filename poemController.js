const Poem = require('../models/Poem');

const getPoems = async (req, res) => {
  const poems = await Poem.find({ user: req.user._id }).sort({ createdAt: -1 });
  return res.json({ poems });
};

const createPoem = async (req, res) => {
  const { title, content, mood, tags } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content are required' });
  }

  const poem = await Poem.create({
    user: req.user._id,
    title,
    content,
    mood: mood || 'Dreamy',
    tags: Array.isArray(tags) ? tags : []
  });

  return res.status(201).json({ poem });
};

module.exports = { getPoems, createPoem };