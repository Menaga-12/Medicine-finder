const pool = require("../config/db");

// GET /api/wishlist
exports.list = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT m.* FROM wishlist w JOIN medicines m ON m.id = w.medicine_id
     WHERE w.user_id = ? ORDER BY w.created_at DESC`,
    [req.user.id]
  );
  res.json(rows);
};

// POST /api/wishlist  { medicine_id }
exports.add = async (req, res) => {
  const { medicine_id } = req.body;
  if (!medicine_id) return res.status(400).json({ error: "medicine_id is required" });
  await pool.query(
    "INSERT IGNORE INTO wishlist (user_id, medicine_id) VALUES (?, ?)",
    [req.user.id, medicine_id]
  );
  res.status(201).json({ success: true });
};

// DELETE /api/wishlist/:medicineId
exports.remove = async (req, res) => {
  await pool.query("DELETE FROM wishlist WHERE user_id = ? AND medicine_id = ?", [req.user.id, req.params.medicineId]);
  res.json({ success: true });
};
