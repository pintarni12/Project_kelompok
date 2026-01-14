const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const pengaduanController = require("../controllers/pengaduanController");
const { verifyToken } = require("../middleware/authMiddleware");

// Konfigurasi folder upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const datetime = "Current Year: " + year;
    const uniqueName = datetime + "_" + file.originalname;
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

router.post(
  "/tambah",
  verifyToken,
  upload.single("file"),
  pengaduanController.tambahPengaduan
);

module.exports = router;