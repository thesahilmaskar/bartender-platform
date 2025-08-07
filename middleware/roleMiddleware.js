// middleware/roleMiddleware.js

// Middleware factory: check if the user has the required role
function checkRole(requiredRole) {
  return (req, res, next) => {
    if (req.user && req.user.role === requiredRole) {
      next();
    } else {
      res.status(403).json({ message: `Forbidden: Requires ${requiredRole} role` });
    }
  };
}

module.exports = checkRole;
