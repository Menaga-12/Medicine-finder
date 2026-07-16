import React from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Minus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { MedIcon, EmptyState, SummaryRow, PrimaryBtn, qtyBtn } from "../components/ui";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateQty, removeItem, subtotal } = useCart();
  const delivery = cart.length ? 30 : 0;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 24px 60px" }}>
      <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 26, color: "#16232B" }}>Your Cart</h1>
      {cart.length === 0 ? (
        <EmptyState text="Your cart is empty — go find a medicine." />
      ) : (
        <>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
            {cart.map((item) => (
              <div key={item.medicine.id} style={{ display: "flex", alignItems: "center", gap: 14, background: "white", border: "1px solid #EAF0F2", borderRadius: 16, padding: 14 }}>
                <MedIcon color="#1D6FA5" size={20} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#16232B" }}>{item.medicine.name}</div>
                  <div style={{ fontSize: 12, color: "#8FA1A8" }}>₹{item.medicine.price} each</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #EAF0F2", borderRadius: 999 }}>
                  <button onClick={() => updateQty(item.medicine.id, item.qty - 1)} style={qtyBtn}><Minus size={13} /></button>
                  <span style={{ width: 26, textAlign: "center", fontWeight: 700, fontSize: 13 }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.medicine.id, item.qty + 1)} style={qtyBtn}><Plus size={13} /></button>
                </div>
                <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, color: "#1D6FA5", width: 60, textAlign: "right" }}>₹{item.medicine.price * item.qty}</span>
                <button onClick={() => removeItem(item.medicine.id)} style={{ border: "none", background: "none", cursor: "pointer" }}><Trash2 size={16} color="#B9C6CB" /></button>
              </div>
            ))}
          </div>

          <div style={{ background: "#F8FBFA", borderRadius: 16, padding: 20, marginTop: 22 }}>
            <SummaryRow label="Subtotal" value={`₹${subtotal}`} />
            <SummaryRow label="Delivery charge" value={`₹${delivery}`} />
            <div style={{ borderTop: "1px solid #EAF0F2", margin: "10px 0" }} />
            <SummaryRow label="Total" value={`₹${subtotal + delivery}`} bold />
          </div>
          <PrimaryBtn full style={{ marginTop: 18 }} onClick={() => navigate("/checkout")}>Proceed to Checkout <ArrowRight size={15} /></PrimaryBtn>
        </>
      )}
    </div>
  );
}
