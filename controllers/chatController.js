// controllers/chatController.js
const { readJSON, writeJSON } = require('../utils/fileUtils');

exports.getChat = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;
    const chats = await readJSON('chat.json') || {};
    res.json(chats[bookingId] || []);  // return array of messages or empty
  } catch (err) {
    res.status(500).json({ message: 'Error fetching chat' });
  }
};

exports.postMessage = async (req, res) => {
  try {
    const bookingId = req.params.bookingId;
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ message: 'Message text is required' });
    }
    const chats = await readJSON('chat.json') || {};
    // Initialize chat thread if needed
    if (!chats[bookingId]) chats[bookingId] = [];
    // Append new message
    chats[bookingId].push({
      sender: req.user.role,
      text: message,
      timestamp: new Date().toISOString()
    });
    await writeJSON('chat.json', chats);
    res.status(201).json({ message: 'Message sent' });
  } catch (err) {
    res.status(500).json({ message: 'Error posting message' });
  }
};
