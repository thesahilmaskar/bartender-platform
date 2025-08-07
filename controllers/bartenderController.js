// controllers/bartenderController.js
const { readJSON, writeJSON } = require('../utils/fileUtils');
const bcrypt = require('bcrypt');

exports.getBookings = async (req, res) => {
  try {
    const bartenderId = req.user.id;
    const bookings = await readJSON('bookings.json') || {};
    const myBookings = Object.values(bookings).filter(b => b.bartenderId === bartenderId);
    res.json(myBookings);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching bookings' });
  }
};

exports.updateAvailability = async (req, res) => {
  try {
    const bartenderId = req.user.id;
    const { availableDates } = req.body; // expect array of date strings
    if (!Array.isArray(availableDates)) {
      return res.status(400).json({ message: 'availableDates must be an array' });
    }
    const availability = await readJSON('availability.json') || [];
    // Remove any existing entry for this bartender
    const newAvail = availability.filter(a => a.bartenderId !== bartenderId);
    newAvail.push({ bartenderId, availableDates });
    await writeJSON('availability.json', newAvail);
    res.json({ message: 'Availability updated' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating availability' });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const bartenderId = req.user.id;
    const { username, password } = req.body; // allow updating username/password
    const users = await readJSON('users.json') || {};
    const user = users[bartenderId];
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (username) user.username = username;
    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }
    users[bartenderId] = user;
    await writeJSON('users.json', users);
    res.json({ message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating profile' });
  }
};
