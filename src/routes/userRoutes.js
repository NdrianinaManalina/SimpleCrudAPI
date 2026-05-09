const express = requires("express");
const verifyToken = requires("../middlewares/authMiddleware");
const authorizeRoles = requires("../middlewares/userMiddleware");

const router = express.Router();

// Admin Routes
router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
    res.json({ message: "Welcome Admin" });
});

// Admin and Manager Routes
router.get("/manager", verifyToken, authorizeRoles("admin", "manager"), (req, res) => {
    res.json({ message: "Welcome Manager" });
});

// All Access Routes
router.get("/user", verifyToken, authorizeRoles("admin", "manager", "user"), (req, res) => {
    res.json({ message: "Welcome User" });
});

module.exports = router;