// controllers/adminController.js
const { readJSON } = require('../utils/fileUtils');

exports.getAllBookings = async (req, res) => {
  const bookings = await readJSON('bookings.json') || {};
  res.json(Object.values(bookings));
};

exports.getAllUsers = async (req, res) => {
  const users = await readJSON('users.json') || {};
  // Only users with role 'user'
  const allUsers = Object.values(users).filter(u => u.role === 'user');
  res.json(allUsers);
};

exports.getAllBartenders = async (req, res) => {
  const users = await readJSON('users.json') || {};
  const bartenders = Object.values(users).filter(u => u.role === 'bartender');
  res.json(bartenders);
};

exports.getChatLogs = async (req, res) => {
  const chats = await readJSON('chat.json') || {};
  res.json(chats); // returns all booking-based chat logs
};

exports.getComplaints = async (req, res) => {
  const complaints = await readJSON('complaints.json') || [];
  res.json(complaints);
};
