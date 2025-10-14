const Application = require("../models/application");

const requireAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
};

const requireAgent = (req, res, next) => {
  if (req.user.role !== "agent") {
    return res.status(403).json({ message: "Access denied. Agents only." });
  }
  next();
};

const checkApplicationAccess = async (req, res, next) => {
  try {
    const user = req.user;
    const appId = req.params.id; // assuming the route has /applications/:id
    console.log("Checking access for user:", user._id, "to application:", appId);

    // Admins can access everything
    if (user.role === "admin") {
      return next();
    }

    // Agents can only access their assigned applications
    if (user.role === "agent") {
      const application = await Application.findById(appId).select("assignedTo");
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }

      // Compare assignedTo with the logged-in agent's ID
      if (application.assignedTo.toString() !== user._id.toString()) {
        return res.status(403).json({ message: "Access denied: not assigned to you" });
      }

      return next();
    }

    // Default deny if role doesn’t match any
    return res.status(403).json({ message: "Access denied" });

  } catch (err) {
    console.error("Access check error:", err);
    return res.status(500).json({ message: "Server error while verifying access" });
  }
};

module.exports = { requireAdmin, requireAgent, checkApplicationAccess };