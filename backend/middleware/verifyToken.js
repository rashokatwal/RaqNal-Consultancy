const jwt = require('jsonwebtoken');
const User = require('../models/user');

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Token comes as "Bearer <token>"
  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Invalid token format" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ fetch the user from DB and attach to req.user
    const user = await User.findById(decoded.id).select("-password"); // exclude password for security
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; // attach full user document (with role)
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(204).json({ message: "Token expired" });
    }
    return res.status(401).json({ message: "Failed to authenticate token" });
  }
};

module.exports = verifyToken;
