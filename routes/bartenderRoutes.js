// routes/bartenderRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const checkRole = require('../middleware/roleMiddleware');
const bartenderController = require('../controllers/bartenderController');

router.get('/bookings', auth, checkRole('bartender'), bartenderController.getBookings);
router.put('/availability', auth, checkRole('bartender'), bartenderController.updateAvailability);
router.put('/profile', auth, checkRole('bartender'), bartenderController.updateProfile);

module.exports = router;
