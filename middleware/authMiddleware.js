// middleware/authMiddleware.js
require('dotenv').config();
const jwt = require('jsonwebtoken');

// Verify JWT and attach decoded user to req.user
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer token
  if (!token) return res.status(401).json({ message: 'No token provided' });
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user; // { id, role, iat, exp }
    next();
  });
}

module.exports = authenticateToken;
