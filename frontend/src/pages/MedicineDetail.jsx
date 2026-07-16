import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Plus, Minus, ShoppingCart, Heart, AlertTriangle, ChevronRight, MapPin, Pill } from "lucide-react";
import { getMedicine, getPharmaciesForMedicine } from "../api/medicines";
import { addToWishlist, removeFromWishlist, getWishlist } from "../api/wishlist";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { Capsule, PrimaryBtn, GhostBtn, SectionHead, StockBadge, qtyBtn } from "../components/ui";

export default function MedicineDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [medicine, setMedicine] = useState(null);
  const [nearby, setNearby] = useState([]);
  const [qty, setQty] = useState(1);
  const [isWish, setIsWish] = useState(false);

  useEffect(() => {
    getMedicine(id).then(setMedicine).catch(() => {});
    getPharmaciesForMedicine(id).then(setNearby).catch(() => {});
    if (user) getWishlist().then((list) => setIsWish(list.some((m) => String(m.id) === String(id)))).catch(() => {});
  }, [id, user]);

  const toggleWishlist = async () => {
    if (!user) return navigate("/login");
    if (isWish) { await removeFromWishlist(id); setIsWish(false); }
    else { await addToWishlist(id); setIsWish(true); }
  };

  const handleAdd = (pharmacyId, price) => {
    addToCart({ ...medicine, price: price ?? medicine.base_price }, pharmacyId || nearby[0]?.id, qty);
  };

  if (!medicine) return <div style={{ padding: 60, textAlign: "center", color: "#8FA1A8" }}>Loading medicine…</div>;

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px 60px" }}>
      <Crumb items={["Home", medicine.category, medicine.name]} />
      <div className="mf-detail-grid" style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 32, marginTop: 20 }}>
        <div style={{ background: "#1D6FA512", borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", height: 260 }}>
          <Pill size={90} color="#1D6FA5" strokeWidth={1.2} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 28, margin: 0, color: "#16232B" }}>{medicine.name}</h1>
              <p style={{ color: "#8FA1A8", margin: "6px 0 0", fontSize: 13.5 }}>{medicine.generic_name} · by {medicine.manufacturer}</p>
            </div>
            {!!medicine.prescription_required && <Capsule style={{ background: "#FBEAEA", color: "#B23B3B" }}><AlertTriangle size={11} /> Prescription Required</Capsule>}
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 10, margin: "18px 0" }}>
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 26, fontWeight: 700, color: "#1D6FA5" }}>₹{medicine.base_price}</span>
            <span style={{ fontSize: 12.5, color: "#8FA1A8" }}>starting price across nearby pharmacies</span>
          </div>

          <p style={{ fontSize: 14, lineHeight: 1.65, color: "#4A5A63" }}>{medicine.description}</p>

          <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "22px 0" }}>
            <div style={{ display: "flex", alignItems: "center", border: "1.5px solid #EAF0F2", borderRadius: 999 }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={qtyBtn}><Minus size={14} /></button>
              <span style={{ width: 30, textAlign: "center", fontWeight: 700, fontFamily: "'IBM Plex Mono',monospace" }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={qtyBtn}><Plus size={14} /></button>
            </div>
            <PrimaryBtn onClick={() => handleAdd()}><ShoppingCart size={15} /> Add to Cart</PrimaryBtn>
            <GhostBtn onClick={() => { handleAdd(); navigate("/checkout"); }}>Buy Now</GhostBtn>
            <button onClick={toggleWishlist} style={{ border: "none", background: "none", cursor: "pointer" }}>
              <Heart size={20} color={isWish ? "#D64545" : "#B9C6CB"} fill={isWish ? "#D64545" : "none"} />
            </button>
          </div>

          <DetailRow label="Uses" value={medicine.uses} />
          <DetailRow label="Dosage" value={medicine.dosage_info} />
          <DetailRow label="Side Effects" value={medicine.side_effects} />
        </div>
      </div>

      <div style={{ marginTop: 40 }}>
        <SectionHead eyebrow="Availability" title="Nearby shops with this medicine" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
          {nearby.map((p) => (
            <div key={p.id} onClick={() => navigate(`/pharmacy/${p.id}?medId=${medicine.id}`)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", borderRadius: 14, background: "white", border: "1px solid #EAF0F2", cursor: "pointer", gap: 12, flexWrap: "wrap" }}>
              <div style={{ minWidth: 200 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#16232B" }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "#8FA1A8", marginTop: 2 }}>{p.address}</div>
              </div>
              <StockBadge status={p.stock_status} />
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, color: "#1D6FA5" }}>₹{p.price}</span>
              <ChevronRight size={16} color="#B9C6CB" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div style={{ padding: "12px 0", borderTop: "1px solid #F2F6F7" }}>
      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#8FA1A8", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
      <div style={{ fontSize: 13.5, color: "#4A5A63", marginTop: 4, lineHeight: 1.55 }}>{value}</div>
    </div>
  );
}
function Crumb({ items }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#8FA1A8", flexWrap: "wrap" }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight size={11} />}
          {i === 0 ? <Link to="/" style={{ color: "#8FA1A8" }}>{it}</Link> : <span style={{ color: i === items.length - 1 ? "#16232B" : "#8FA1A8", fontWeight: i === items.length - 1 ? 700 : 500 }}>{it}</span>}
        </React.Fragment>
      ))}
    </div>
  );
}
