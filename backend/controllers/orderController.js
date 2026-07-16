const pool = require("../config/db");

// POST /api/orders — place an order (customer)
// body: { pharmacy_id, items: [{ medicine_id, quantity, unit_price }], delivery_address_id, payment_method, coupon_code }
exports.create = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    const { pharmacy_id, items, delivery_address_id, payment_method, coupon_code } = req.body;
    if (!pharmacy_id || !items || items.length === 0 || !payment_method) {
      return res.status(400).json({ error: "pharmacy_id, items and payment_method are required" });
    }

    const subtotal = items.reduce((s, it) => s + it.unit_price * it.quantity, 0);
    const delivery_charge = 30;
    const discount = coupon_code && coupon_code.toUpperCase() === "HEALTH10" ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal + delivery_charge - discount;

    await conn.beginTransaction();

    const [orderResult] = await conn.query(
      `INSERT INTO orders (user_id, pharmacy_id, delivery_address_id, status, payment_method, subtotal, delivery_charge, discount, total, coupon_code)
       VALUES (?, ?, ?, 'order_placed', ?, ?, ?, ?, ?, ?)`,
      [req.user.id, pharmacy_id, delivery_address_id || null, payment_method, subtotal, delivery_charge, discount, total, coupon_code || null]
    );
    const orderId = orderResult.insertId;

    for (const it of items) {
      await conn.query(
        "INSERT INTO order_items (order_id, medicine_id, quantity, unit_price) VALUES (?, ?, ?, ?)",
        [orderId, it.medicine_id, it.quantity, it.unit_price]
      );
    }

    await conn.commit();
    res.status(201).json({ id: orderId, total, status: "order_placed" });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ error: "Failed to place order" });
  } finally {
    conn.release();
  }
};

// GET /api/orders — the logged-in customer's own orders
exports.myOrders = async (req, res) => {
  const [orders] = await pool.query(
    `SELECT o.*, p.name AS pharmacy_name FROM orders o
     JOIN pharmacies p ON p.id = o.pharmacy_id
     WHERE o.user_id = ? ORDER BY o.created_at DESC`,
    [req.user.id]
  );
  res.json(orders);
};

// GET /api/orders/:id
exports.getOne = async (req, res) => {
  const [orders] = await pool.query(
    `SELECT o.*, p.name AS pharmacy_name FROM orders o
     JOIN pharmacies p ON p.id = o.pharmacy_id WHERE o.id = ?`,
    [req.params.id]
  );
  if (orders.length === 0) return res.status(404).json({ error: "Order not found" });

  const order = orders[0];
  if (req.user.role === "customer" && order.user_id !== req.user.id) {
    return res.status(403).json({ error: "Not your order" });
  }

  const [items] = await pool.query(
    `SELECT oi.*, m.name AS medicine_name FROM order_items oi
     JOIN medicines m ON m.id = oi.medicine_id WHERE oi.order_id = ?`,
    [req.params.id]
  );
  res.json({ ...order, items });
};

// PATCH /api/orders/:id/status — pharmacy/admin updates status
exports.updateStatus = async (req, res) => {
  const { status } = req.body;
  const valid = ["order_placed", "confirmed", "packed", "out_for_delivery", "delivered", "cancelled"];
  if (!valid.includes(status)) return res.status(400).json({ error: "Invalid status value" });

  if (req.user.role === "pharmacy") {
    const [rows] = await pool.query("SELECT pharmacy_id FROM orders WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: "Order not found" });
    if (String(rows[0].pharmacy_id) !== String(req.user.pharmacy_id)) {
      return res.status(403).json({ error: "You can only update your own pharmacy's orders" });
    }
  }

  await pool.query("UPDATE orders SET status = ? WHERE id = ?", [status, req.params.id]);
  res.json({ success: true });
};
