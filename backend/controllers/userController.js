const db = require("../config/db");

exports.getUsers = (req, res) => {
  db.query("SELECT id, nama, email, role FROM users", (err, result) => {
    if (err) return res.status(500).json({ message: err.sqlMessage });
    res.json(result);
  });
};
