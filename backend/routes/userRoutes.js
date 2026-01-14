const express = require("express");
const router = express.Router();
const { verifyToken, requireRole } = require("../middleware/authMiddleware");
const { getUsers } = require("../controllers/userController");

router.get("/", verifyToken, requireRole("admin"), getUsers);

module.exports = router;
