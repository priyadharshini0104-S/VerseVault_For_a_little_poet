const Profile = require('../models/Profile');

const getMyProfile = async (req, res) => {
  let profile = await Profile.findOne({ user: req.user._id });

  if (!profile) {
    profile = await Profile.create({
      user: req.user._id,
      displayName: req.user.name
    });
  }

  return res.json({ profile });
};

module.exports = { getMyProfile };