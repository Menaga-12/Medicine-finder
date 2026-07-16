const pool = require("../config/db");

// GET /api/medicines  — optional ?q=search&category=
exports.list = async (req, res) => {
  const { q, category } = req.query;
  let sql = "SELECT * FROM medicines WHERE 1=1";
  const params = [];

  if (q) {
    sql += " AND (name LIKE ? OR generic_name LIKE ? OR category LIKE ?)";
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (category) {
    sql += " AND category = ?";
    params.push(category);
  }
  sql += " ORDER BY name ASC";

  const [rows] = await pool.query(sql, params);
  res.json(rows);
};

// GET /api/medicines/:id
exports.getOne = async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM medicines WHERE id = ?", [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: "Medicine not found" });
  res.json(rows[0]);
};

// GET /api/medicines/:id/pharmacies — nearby pharmacies + stock/price for this medicine
exports.pharmaciesForMedicine = async (req, res) => {
  const [rows] = await pool.query(
    `SELECT p.id, p.name, p.address, p.latitude, p.longitude, p.phone, p.opening_hours,
            p.is_24_7, p.delivery_available, p.delivery_time_minutes, p.rating,
            i.price, i.stock_status, i.quantity
     FROM inventory i
     JOIN pharmacies p ON p.id = i.pharmacy_id
     WHERE i.medicine_id = ?
     ORDER BY i.stock_status = 'in_stock' DESC, i.price ASC`,
    [req.params.id]
  );
  res.json(rows);
};

// ---- Admin-only management ----

exports.create = async (req, res) => {
  const { name, generic_name, category, manufacturer, description, uses, dosage_info, side_effects, prescription_required, base_price, image_url } = req.body;
  if (!name || !base_price) return res.status(400).json({ error: "name and base_price are required" });

  const [result] = await pool.query(
    `INSERT INTO medicines (name, generic_name, category, manufacturer, description, uses, dosage_info, side_effects, prescription_required, base_price, image_url)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, generic_name, category, manufacturer, description, uses, dosage_info, side_effects, !!prescription_required, base_price, image_url]
  );
  res.status(201).json({ id: result.insertId });
};

exports.update = async (req, res) => {
  const fields = ["name", "generic_name", "category", "manufacturer", "description", "uses", "dosage_info", "side_effects", "prescription_required", "base_price", "image_url"];
  const updates = [];
  const params = [];
  for (const f of fields) {
    if (req.body[f] !== undefined) {
      updates.push(`${f} = ?`);
      params.push(req.body[f]);
    }
  }
  if (updates.length === 0) return res.status(400).json({ error: "No fields to update" });
  params.push(req.params.id);
  await pool.query(`UPDATE medicines SET ${updates.join(", ")} WHERE id = ?`, params);
  res.json({ success: true });
};

exports.remove = async (req, res) => {
  await pool.query("DELETE FROM medicines WHERE id = ?", [req.params.id]);
  res.json({ success: true });
};
