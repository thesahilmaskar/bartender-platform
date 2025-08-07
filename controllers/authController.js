// controllers/authController.js
const { readJSON, writeJSON } = require('../utils/fileUtils');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Register a new user (role defaults to 'user')
exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const users = await readJSON('users.json') || {};
    // Prevent duplicate usernames
    const existing = Object.values(users).find(u => u.username === username);
    if (existing) return res.status(400).json({ message: 'Username already exists' });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // Generate simple numeric ID
    const newUserId = Date.now().toString();
    users[newUserId] = {
      id: newUserId,
      username,
      password: hashedPassword,
      role: role === 'bartender' || role === 'admin' ? role : 'user',
      // Add other profile fields as needed (e.g., name, email)
    };
    await writeJSON('users.json', users);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error registering user' });
  }
};

// Login existing user and issue JWT
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const users = await readJSON('users.json') || {};
    const user = Object.values(users).find(u => u.username === username);
    if (!user) return res.status(400).json({ message: 'Invalid username or password' });

    // Compare password hash
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid username or password' });

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );
    res.json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in' });
  }
};
