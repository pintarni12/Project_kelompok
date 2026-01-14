const db = require('../config/db');

function q(sql) {
  return new Promise((resolve, reject) => {
    db.query(sql, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

(async () => {
  try {
    console.log('Checking DB...');
    const users = await q('SELECT id, nama, email, role FROM users LIMIT 5');
    const mahasiswa = await q('SELECT id, nama, email FROM mahasiswa LIMIT 5');
    const pengaduan = await q('SELECT id, mahasiswa_id, tanggal, ruang, status, deskripsi FROM pengaduan ORDER BY tanggal DESC LIMIT 10');
    console.log('\nUsers sample:');
    console.log(JSON.stringify(users, null, 2));
    console.log('\nMahasiswa sample:');
    console.log(JSON.stringify(mahasiswa, null, 2));
    console.log('\nPengaduan sample:');
    console.log(JSON.stringify(pengaduan, null, 2));
    process.exit(0);
  } catch (err) {
    console.error('Error checking DB:', err && err.message ? err.message : err);
    process.exit(1);
  }
})();