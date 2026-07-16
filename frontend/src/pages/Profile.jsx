import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ClipboardList } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getWishlist } from "../api/wishlist";
import { getMyOrders } from "../api/orders";
import { EmptyState, GhostBtn, PanelTitle, MedIcon, cardStyle } from "../components/ui";

export default function Profile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    getWishlist().then(setWishlist).catch(() => {});
    getMyOrders().then(setOrders).catch(() => {});
  }, [user]);

  if (!user) {
    return (
      <div style={{ padding: 60, textAlign: "center" }}>
        <EmptyState text="Please login to view your profile." />
        <GhostBtn onClick={() => navigate("/login")}>Login</GhostBtn>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "32px 24px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#1D6FA5", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, fontFamily: "'Fraunces',serif" }}>{user.name[0]}</div>
        <div>
          <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 22, margin: 0, color: "#16232B" }}>{user.name}</h1>
          <p style={{ color: "#8FA1A8", fontSize: 13, margin: "4px 0 0" }}>{user.email}</p>
        </div>
      </div>

      <div style={{ marginTop: 30 }}>
        <PanelTitle icon={Heart} title={`Wishlist (${wishlist.length})`} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {wishlist.length === 0 && <p style={{ fontSize: 13, color: "#8FA1A8" }}>No saved medicines yet.</p>}
          {wishlist.map((m) => (
            <div key={m.id} onClick={() => navigate(`/medicine/${m.id}`)} style={{ ...cardStyle, width: 160 }}>
              <MedIcon color="#1D6FA5" size={16} /><p style={{ fontSize: 12.5, fontWeight: 700, marginTop: 8 }}>{m.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 30 }}>
        <PanelTitle icon={ClipboardList} title={`Order History (${orders.length})`} />
        {orders.length === 0 && <p style={{ fontSize: 13, color: "#8FA1A8" }}>No orders yet.</p>}
        {orders.map((o) => (
          <div key={o.id} onClick={() => navigate(`/tracking/${o.id}`)} style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px", borderRadius: 12, background: "#F8FBFA", marginBottom: 8, cursor: "pointer" }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>Order #{o.id}</span>
            <span style={{ fontSize: 12, color: "#1F8A70" }}>{o.status.replace(/_/g, " ")}</span>
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12.5 }}>₹{o.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
