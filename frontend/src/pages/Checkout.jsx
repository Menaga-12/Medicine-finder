import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CreditCard, Zap, Building2, Banknote, BadgeCheck, Check } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { placeOrder } from "../api/orders";
import { PrimaryBtn, GhostBtn, PanelTitle, SummaryRow, panelStyle, inputStyle } from "../components/ui";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const [addr, setAddr] = useState("12 RS Puram Main Rd, Erode, TN 638001");
  const [payment, setPayment] = useState("cod");
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  const discount = applied ? Math.round(subtotal * 0.1) : 0;
  const delivery = cart.length ? 30 : 0;
  const total = subtotal + delivery - discount;

  const handlePlaceOrder = async () => {
    if (!user) return navigate("/login");
    if (cart.length === 0) return;
    setPlacing(true);
    setError("");
    try {
      // Group cart items by pharmacy — the API creates one order per pharmacy
      const byPharmacy = {};
      cart.forEach((item) => {
        const key = item.pharmacyId || "unassigned";
        byPharmacy[key] = byPharmacy[key] || [];
        byPharmacy[key].push(item);
      });

      let lastOrderId = null;
      for (const [pharmacyId, items] of Object.entries(byPharmacy)) {
        const result = await placeOrder({
          pharmacy_id: pharmacyId,
          items: items.map((it) => ({ medicine_id: it.medicine.id, quantity: it.qty, unit_price: it.medicine.price })),
          payment_method: payment,
          coupon_code: applied ? coupon : undefined,
        });
        lastOrderId = result.id;
      }
      clearCart();
      navigate(`/tracking/${lastOrderId}`);
    } catch (err) {
      setError(err?.response?.data?.error || "Could not place the order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div style={{ maxWidth: 760, margin: "0 auto", padding: "32px 24px 60px" }}>
      <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 26, color: "#16232B" }}>Checkout</h1>

      <div style={panelStyle}>
        <PanelTitle icon={MapPin} title="Delivery Address" />
        <textarea value={addr} onChange={(e) => setAddr(e.target.value)} rows={2} style={inputStyle} />
      </div>

      <div style={panelStyle}>
        <PanelTitle icon={CreditCard} title="Payment Method" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[["upi", "UPI", Zap], ["card", "Credit / Debit Card", CreditCard], ["netbanking", "Net Banking", Building2], ["cod", "Cash on Delivery", Banknote]].map(([k, l, Icon]) => (
            <div key={k} onClick={() => setPayment(k)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 14px", borderRadius: 12, border: "1.5px solid " + (payment === k ? "#1D6FA5" : "#EAF0F2"), background: payment === k ? "#EAF3F0" : "white", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
              <Icon size={15} color={payment === k ? "#1D6FA5" : "#8FA1A8"} /> {l}
            </div>
          ))}
        </div>
      </div>

      <div style={panelStyle}>
        <PanelTitle icon={BadgeCheck} title="Coupon" />
        <div style={{ display: "flex", gap: 8 }}>
          <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Enter coupon code" style={{ ...inputStyle, flex: 1 }} />
          <GhostBtn onClick={() => setApplied(coupon.trim().toUpperCase() === "HEALTH10")}>Apply</GhostBtn>
        </div>
        {applied && <p style={{ fontSize: 12, color: "#1F8A70", marginTop: 6 }}>HEALTH10 applied — 10% off</p>}
        {!applied && <p style={{ fontSize: 11.5, color: "#8FA1A8", marginTop: 6 }}>Try code HEALTH10</p>}
      </div>

      <div style={{ background: "#F8FBFA", borderRadius: 16, padding: 20, marginTop: 18 }}>
        <SummaryRow label="Subtotal" value={`₹${subtotal}`} />
        <SummaryRow label="Delivery" value={`₹${delivery}`} />
        {applied && <SummaryRow label="Discount" value={`-₹${discount}`} />}
        <div style={{ borderTop: "1px solid #EAF0F2", margin: "10px 0" }} />
        <SummaryRow label="Total" value={`₹${total}`} bold />
      </div>

      {error && <p style={{ color: "#B23B3B", fontSize: 13, marginTop: 10 }}>{error}</p>}
      <PrimaryBtn full disabled={cart.length === 0 || placing} style={{ marginTop: 18 }} onClick={handlePlaceOrder}>
        <Check size={15} /> {placing ? "Placing order…" : "Place Order"}
      </PrimaryBtn>
    </div>
  );
}
