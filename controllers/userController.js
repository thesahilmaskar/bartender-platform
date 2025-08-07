// controllers/userController.js
const { readJSON, writeJSON } = require('../utils/fileUtils');

exports.listAvailableBartenders = async (req, res) => {
  try {
    const date = req.query.date; // optional
    const availability = await readJSON('availability.json') || [];
    const users = await readJSON('users.json') || {};

    let bartenderIds = [];
    if (date) {
      // Find bartenders available on the given date
      bartenderIds = availability
        .filter(a => a.availableDates && a.availableDates.includes(date))
        .map(a => a.bartenderId);
    } else {
      // All bartenders who have any availability listed
      bartenderIds = availability.map(a => a.bartenderId);
    }
    // Filter unique IDs and map to user profiles
    bartenderIds = [...new Set(bartenderIds)];
    const bartenders = Object.values(users).filter(u =>
      bartenderIds.includes(u.id) && u.role === 'bartender'
    );
    res.json(bartenders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching bartenders' });
  }
};

// controllers/userController.js (continued)

// Create a new booking
exports.createBooking = async (req, res) => {
  try {
    const { bartenderId, date } = req.body;
    const userId = req.user.id;
    if (!bartenderId || !date) {
      return res.status(400).json({ message: 'Bartender ID and date are required' });
    }
    const bookings = await readJSON('bookings.json') || {};
    const newBookingId = Date.now().toString();
    bookings[newBookingId] = {
      id: newBookingId,
      userId,
      bartenderId,
      date,
      status: 'pending' // or 'confirmed'
    };
    await writeJSON('bookings.json', bookings);
    res.status(201).json({ message: 'Booking request created', booking: bookings[newBookingId] });
  } catch (err) {
    res.status(500).json({ message: 'Error creating booking' });
  }
};

// View booking history for the authenticated user
exports.getBookingHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const bookings = await readJSON('bookings.json') || {};
    const userBookings = Object.values(bookings).filter(b => b.userId === userId);
    res.json(userBookings);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching booking history' });
  }
};

