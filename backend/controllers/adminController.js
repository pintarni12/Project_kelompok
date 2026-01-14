const db = require("../config/db");

// ================= LIST PENGADUAN =================
exports.listPengaduan = (req, res) => {
  const query = `
    SELECT 
      p.id,
      p.tanggal,
      p.ruang,
      p.kategori,
      p.deskripsi,
      p.status,
      m.nama AS nama_mahasiswa
    FROM pengaduan p
    JOIN mahasiswa m ON p.mahasiswa_id = m.id
    ORDER BY p.tanggal DESC
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Gagal mengambil pengaduan" });
    }

    res.json({ data: results });
  });
};

// ================= DETAIL PENGADUAN =================
exports.detailPengaduan = (req, res) => {
  const { id } = req.params;

  db.query(
    `
    SELECT p.*, m.nama AS nama_mahasiswa
    FROM pengaduan p
    JOIN mahasiswa m ON p.mahasiswa_id = m.id
    WHERE p.id = ?
    `,
    [id],
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Error" });
      if (rows.length === 0)
        return res.status(404).json({ message: "Tidak ditemukan" });

      res.json(rows[0]);
    }
  );
};

// ================= UPDATE STATUS =================
exports.updateStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!["menunggu", "proses", "selesai"].includes(status)) {
    return res.status(400).json({ message: "Status tidak valid" });
  }

  const adminId = req.user.id || req.user.userId;

  db.query(
    "UPDATE pengaduan SET status=? WHERE id=?",
    [status, id],
    (err) => {
      if (err) return res.status(500).json({ message: "Gagal update" });

      db.query(
        `
        INSERT INTO log_penanganan
        (pengaduan_id, admin_id, status, waktu)
        VALUES (?, ?, ?, NOW())
        `,
        [id, adminId, status],
        () => {
          res.json({ message: "Status & log berhasil disimpan" });
        }
      );
    }
  );
};

// ================= LIST LOG =================
exports.listLogPenanganan = (req, res) => {
  db.query(
    `
    SELECT 
      l.id,
      l.status,
      l.waktu,
      u.nama AS admin,
      p.deskripsi
    FROM log_penanganan l
    JOIN users u ON l.admin_id = u.id
    JOIN pengaduan p ON l.pengaduan_id = p.id
    ORDER BY l.waktu DESC
    `,
    (err, rows) => {
      if (err) return res.status(500).json({ message: "Error log" });
      res.json({ data: rows });
    }
  );
};
