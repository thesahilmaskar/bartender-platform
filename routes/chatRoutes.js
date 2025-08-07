// routes/chatRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const chatController = require('../controllers/chatController');

router.get('/:bookingId', auth, chatController.getChat);
router.post('/:bookingId', auth, chatController.postMessage);

module.exports = router;
