const jwt = require("jsonwebtoken");
const SECRET = "rahasia_pengaduan";

// ===== VERIFY TOKEN =====
exports.verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(401).json({ message: "Token tidak ada" });
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ message: "Format token salah" });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = {
      id: decoded.id,
      role: decoded.role
    };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token tidak valid" });
  }
};

// ===== REQUIRE ROLE =====
exports.requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "User belum login" });
    }

    if (req.user.role !== role) {
      return res.status(403).json({ message: "Akses ditolak" });
    }

    next();
  };
};