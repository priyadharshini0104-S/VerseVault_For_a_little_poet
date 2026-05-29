const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    displayName: {
      type: String,
      default: 'Verse Author'
    },
    title: {
      type: String,
      default: 'Keeper of poems'
    },
    bio: {
      type: String,
      default: 'A poet collecting memories, petals, and midnight lines.'
    },
    favoriteThemes: {
      type: [String],
      default: ['moonlight', 'memory', 'rain']
    },
    location: {
      type: String,
      default: 'Salem, Tamil Nadu'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);