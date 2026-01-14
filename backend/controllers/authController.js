const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const SECRET = "rahasia_pengaduan";

exports.register = (req, res) => {
  const { nama, email, password, role } = req.body;

  if (!nama || !email || !password || !role) {
    return res.status(400).json({ message: "Lengkapi data" });
  }

  const hash = bcrypt.hashSync(password, 10);

  db.query(
    "INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)",
    [nama, email, hash, role],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: err.sqlMessage });
      }

      const userId = result.insertId;

      // Jika mahasiswa → buat data mahasiswa di tabel mahasiswa
      if (role === "mahasiswa") {
        db.query(
          "INSERT INTO mahasiswa (id, nama, email) VALUES (?, ?, ?)",
          [userId, nama, email],
          (err2) => {
            if (err2) {
              return res.status(500).json({ message: err2.sqlMessage });
            }
            res.json({ message: "Registrasi mahasiswa berhasil" });
          }
        );
      } else {
        res.json({ message: "Registrasi berhasil" });
      }
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length === 0)
      return res.status(404).json({ message: "User tidak ditemukan" });

    const user = result[0];
    if (!bcrypt.compareSync(password, user.password))
      return res.status(400).json({ message: "Password salah" });

    const token = jwt.sign({ id: user.id, role: user.role }, SECRET, { expiresIn: "8h" });
    res.json({
      token,
      user: { id: user.id, nama: user.nama, email: user.email, role: user.role }
    });
  });
};
