const pool = require("../config/db");

// GET /api/admin/analytics — quick dashboard stats
exports.analytics = async (req, res) => {
  const [[{ totalSales }]] = await pool.query(
    "SELECT COALESCE(SUM(total),0) AS totalSales FROM orders WHERE status != 'cancelled' AND created_at >= (NOW() - INTERVAL 30 DAY)"
  );
  const [[{ orderCount }]] = await pool.query(
    "SELECT COUNT(*) AS orderCount FROM orders WHERE created_at >= (NOW() - INTERVAL 30 DAY)"
  );
  const [[{ pharmacyCount }]] = await pool.query("SELECT COUNT(*) AS pharmacyCount FROM pharmacies");
  const [[{ medicineCount }]] = await pool.query("SELECT COUNT(*) AS medicineCount FROM medicines");
  const [[{ userCount }]] = await pool.query("SELECT COUNT(*) AS userCount FROM users WHERE role = 'customer'");

  res.json({ totalSales, orderCount, pharmacyCount, medicineCount, userCount });
};

// GET /api/admin/users
exports.listUsers = async (req, res) => {
  const [rows] = await pool.query("SELECT id, name, email, mobile_number, role, created_at FROM users ORDER BY created_at DESC");
  res.json(rows);
};

// GET /api/admin/orders — every order across all pharmacies
exports.listOrders = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT o.*, u.name AS customer_name, p.name AS pharmacy_name
     FROM orders o
     JOIN users u ON u.id = o.user_id
     JOIN pharmacies p ON p.id = o.pharmacy_id
     ORDER BY o.created_at DESC`
  );
  res.json(rows);
};

// POST /api/admin/pharmacies — add a new pharmacy
exports.createPharmacy = async (req, res) => {
  const { name, address, latitude, longitude, phone, opening_hours, is_24_7, delivery_available, delivery_time_minutes } = req.body;
  if (!name || !address) return res.status(400).json({ error: "name and address are required" });

  const [result] = await pool.query(
    `INSERT INTO pharmacies (name, address, latitude, longitude, phone, opening_hours, is_24_7, delivery_available, delivery_time_minutes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, address, latitude || null, longitude || null, phone || null, opening_hours || null, !!is_24_7, delivery_available !== false, delivery_time_minutes || 30]
  );
  res.status(201).json({ id: result.insertId });
};

// DELETE /api/admin/pharmacies/:id
exports.removePharmacy = async (req, res) => {
  await pool.query("DELETE FROM pharmacies WHERE id = ?", [req.params.id]);
  res.json({ success: true });
};
