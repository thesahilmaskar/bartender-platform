// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const checkRole = require('../middleware/roleMiddleware');
const userController = require('../controllers/userController');

router.get('/bartenders', auth, checkRole('user'), userController.listAvailableBartenders);
router.post('/bookings', auth, checkRole('user'), userController.createBooking);
router.get('/bookings', auth, checkRole('user'), userController.getBookingHistory);

module.exports = router;
