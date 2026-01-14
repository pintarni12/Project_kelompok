const db = require("../config/db");

exports.tambahPengaduan = (req, res) => {
  const mahasiswa_id = req.user.id;

  const {
    tanggal,
    tempat,
    kategori,
    tingkat,
    ruang,
    penyebab,
    efek,
    deskripsi
  } = req.body;

  const file = req.file ? req.file.filename : ""; // ambil nama file dari multer

  if (!tanggal || !tempat || !kategori || !tingkat || !ruang || !deskripsi) {
    return res.status(400).json({ message: "Data pengaduan belum lengkap" });
  }

  const query = `
    INSERT INTO pengaduan
    (mahasiswa_id, tanggal, tempat, kategori, tingkat, ruang, penyebab, efek, deskripsi, file)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [
      mahasiswa_id,
      tanggal,
      tempat,
      kategori,
      tingkat,
      ruang,
      penyebab || "",
      efek || "",
      deskripsi,
      file
    ],
    (err, result) => {
      if (err) {
        console.error("DB ERROR:", err);
        return res.status(500).json({ message: "Gagal mengirim pengaduan" });
      }

      res.json({
        message: "Pengaduan berhasil dikirim",
        pengaduan_id: result.insertId
      });
    }
  );
};