// routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const checkRole = require('../middleware/roleMiddleware');
const adminController = require('../controllers/adminController');

router.get('/bookings', auth, checkRole('admin'), adminController.getAllBookings);
router.get('/users', auth, checkRole('admin'), adminController.getAllUsers);
router.get('/bartenders', auth, checkRole('admin'), adminController.getAllBartenders);
router.get('/chat', auth, checkRole('admin'), adminController.getChatLogs);
router.get('/complaints', auth, checkRole('admin'), adminController.getComplaints);

module.exports = router;
