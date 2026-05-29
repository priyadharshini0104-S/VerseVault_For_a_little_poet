const express = require('express');
const { getPoems, createPoem } = require('../controllers/poemController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/').get(protect, getPoems).post(protect, createPoem);

module.exports = router;