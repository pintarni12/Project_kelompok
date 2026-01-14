const express = require("express");
const router = express.Router();
const { verifyToken, requireRole } = require("../middleware/authMiddleware");
const adminController = require("../controllers/adminController");

// ambil semua pengaduan (ADMIN)
router.get(
  "/pengaduan",
  verifyToken,
  requireRole("admin"),
  adminController.listPengaduan
);

// detail pengaduan
router.get(
  "/pengaduan/:id",
  verifyToken,
  requireRole("admin"),
  adminController.listPengaduan
);

// update status pengaduan
router.put(
  "/pengaduan/status/:id",
  verifyToken,
  requireRole("admin"),
  adminController.updateStatus
);

// log penanganan
router.get(
  "/log-penanganan",
  verifyToken,
  requireRole("admin"),
  adminController.listLogPenanganan
);

module.exports = router;