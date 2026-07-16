const pool = require("../config/db");

// GET /api/pharmacies
exports.list = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM pharmacies ORDER BY rating DESC");
  res.json(rows);
};

// GET /api/pharmacies/:id
exports.getOne = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM pharmacies WHERE id = ?", [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: "Pharmacy not found" });
  res.json(rows[0]);
};

// GET /api/pharmacies/:id/inventory — full medicine list with stock/price at this pharmacy
exports.inventory = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT m.id, m.name, m.category, m.generic_name, m.prescription_required,
            i.price, i.stock_status, i.quantity
     FROM inventory i
     JOIN medicines m ON m.id = i.medicine_id
     WHERE i.pharmacy_id = ?
     ORDER BY m.name ASC`,
    [req.params.id]
  );
  res.json(rows);
};

// PUT /api/pharmacies/:id/inventory/:medicineId — pharmacy owner updates stock/price
exports.updateInventoryItem = async (req, res) => {
  const { id, medicineId } = req.params;
  const { price, stock_status, quantity } = req.body;

  // Pharmacy accounts may only edit their own pharmacy's inventory
  if (req.user.role === "pharmacy" && String(req.user.pharmacy_id) !== String(id)) {
    return res.status(403).json({ error: "You can only update your own pharmacy's inventory" });
  }

  const updates = [];
  const params = [];
  if (price !== undefined) { updates.push("price = ?"); params.push(price); }
  if (stock_status !== undefined) { updates.push("stock_status = ?"); params.push(stock_status); }
  if (quantity !== undefined) { updates.push("quantity = ?"); params.push(quantity); }
  if (updates.length === 0) return res.status(400).json({ error: "No fields to update" });

  params.push(id, medicineId);
  await pool.query(`UPDATE inventory SET ${updates.join(", ")} WHERE pharmacy_id = ? AND medicine_id = ?`, params);
  res.json({ success: true });
};

// GET /api/pharmacies/:id/orders — orders placed with this pharmacy
exports.orders = async (req, res) => {
  if (req.user.role === "pharmacy" && String(req.user.pharmacy_id) !== String(req.params.id)) {
    return res.status(403).json({ error: "You can only view your own pharmacy's orders" });
  }
  const [rows] = await pool.query(
    `SELECT o.*, u.name AS customer_name, u.mobile_number
     FROM orders o JOIN users u ON u.id = o.user_id
     WHERE o.pharmacy_id = ? ORDER BY o.created_at DESC`,
    [req.params.id]
  );
  res.json(rows);
};
