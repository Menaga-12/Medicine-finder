import React, { useEffect, useState } from "react";
import { Building2, ClipboardList } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getPharmacyInventory, updateInventoryItem, getPharmacyOrders } from "../api/pharmacies";
import { updateOrderStatus } from "../api/orders";
import { MedIcon, StockBadge, PanelTitle, EmptyState, GhostBtn } from "../components/ui";

const NEXT_STATUS = { in_stock: "low_stock", low_stock: "out_of_stock", out_of_stock: "in_stock" };

export default function PharmacyDashboard() {
  const { user } = useAuth();
  const [inventory, setInventory] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user || user.role !== "pharmacy") return;
    getPharmacyInventory(user.pharmacy_id).then(setInventory).catch(() => {});
    getPharmacyOrders(user.pharmacy_id).then(setOrders).catch(() => {});
  }, [user]);

  if (!user || user.role !== "pharmacy") {
    return <div style={{ padding: 60 }}><EmptyState text="Pharmacy login required. Use apollo@medfinder.com / password123." /></div>;
  }

  const cycleStock = async (item) => {
    const next = NEXT_STATUS[item.stock_status];
    await updateInventoryItem(user.pharmacy_id, item.id, { stock_status: next });
    setInventory((inv) => inv.map((x) => (x.id === item.id ? { ...x, stock_status: next } : x)));
  };

  const setOrderStatus = async (orderId, status) => {
    await updateOrderStatus(orderId, status);
    setOrders((os) => os.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Building2 size={22} color="#1D6FA5" />
        <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 24, margin: 0, color: "#16232B" }}>Pharmacy Dashboard</h1>
      </div>
      <p style={{ color: "#8FA1A8", fontSize: 13, marginTop: 6 }}>Click a status badge to cycle stock: In Stock → Low → Out.</p>

      <div style={{ background: "white", border: "1px solid #EAF0F2", borderRadius: 16, marginTop: 20, overflow: "hidden" }}>
        {inventory.map((item) => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderBottom: "1px solid #F2F6F7" }}>
            <MedIcon color="#1D6FA5" size={14} />
            <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{item.name}</span>
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12.5, width: 60 }}>₹{item.price}</span>
            <div onClick={() => cycleStock(item)} style={{ cursor: "pointer" }}><StockBadge status={item.stock_status} /></div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24 }}>
        <PanelTitle icon={ClipboardList} title={`Incoming Orders (${orders.length})`} />
        {orders.length === 0 && <p style={{ fontSize: 13, color: "#8FA1A8" }}>No orders yet.</p>}
        {orders.map((o) => (
          <div key={o.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderRadius: 12, background: "#F8FBFA", marginBottom: 8, flexWrap: "wrap", gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 700 }}>#{o.id} — {o.customer_name}</span>
            <span style={{ fontSize: 12, color: "#1F8A70", fontWeight: 700 }}>{o.status.replace(/_/g, " ")}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <GhostBtn style={{ padding: "5px 12px", fontSize: 11.5 }} onClick={() => setOrderStatus(o.id, "confirmed")}>Accept</GhostBtn>
              <GhostBtn style={{ padding: "5px 12px", fontSize: 11.5, color: "#B23B3B", borderColor: "#F5D6D6" }} onClick={() => setOrderStatus(o.id, "cancelled")}>Reject</GhostBtn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
