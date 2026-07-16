import React, { useEffect, useState } from "react";
import { LayoutDashboard, TrendingUp, Building2, Pill, Package, Plus, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getAnalytics, deleteMedicine } from "../api/admin";
import { getMedicines } from "../api/medicines";
import { MedIcon, GhostBtn, PrimaryBtn, PanelTitle, EmptyState } from "../components/ui";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [meds, setMeds] = useState([]);

  useEffect(() => {
    if (!user || user.role !== "admin") return;
    getAnalytics().then(setStats).catch(() => {});
    getMedicines().then(setMeds).catch(() => {});
  }, [user]);

  if (!user || user.role !== "admin") {
    return <div style={{ padding: 60 }}><EmptyState text="Admin login required. Use admin@medfinder.com / password123." /></div>;
  }

  const cards = stats ? [
    [`₹${stats.totalSales}`, "Sales (30d)", TrendingUp],
    [stats.pharmacyCount, "Active Pharmacies", Building2],
    [stats.medicineCount, "Medicines Listed", Pill],
    [stats.orderCount, "Orders (30d)", Package],
  ] : [];

  const handleDelete = async (id) => {
    await deleteMedicine(id);
    setMeds((m) => m.filter((x) => x.id !== id));
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <LayoutDashboard size={22} color="#1D6FA5" />
        <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 24, margin: 0, color: "#16232B" }}>Admin Dashboard</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginTop: 24 }}>
        {cards.map(([v, l, Icon]) => (
          <div key={l} style={{ background: "white", border: "1px solid #EAF0F2", borderRadius: 16, padding: 18 }}>
            <Icon size={17} color="#1F8A70" />
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 21, fontWeight: 700, marginTop: 10, color: "#16232B" }}>{v}</div>
            <div style={{ fontSize: 12, color: "#8FA1A8" }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 30 }}>
        <PanelTitle icon={Pill} title="Manage Medicines" />
        <div style={{ background: "white", border: "1px solid #EAF0F2", borderRadius: 16, overflow: "hidden" }}>
          {meds.map((m) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderBottom: "1px solid #F2F6F7" }}>
              <MedIcon color="#1D6FA5" size={14} />
              <span style={{ flex: 1, fontSize: 13, fontWeight: 600 }}>{m.name}</span>
              <span style={{ fontSize: 12, color: "#8FA1A8", width: 100 }}>{m.category}</span>
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12.5, width: 60 }}>₹{m.base_price}</span>
              <GhostBtn style={{ padding: "5px 12px", fontSize: 11.5 }}>Edit</GhostBtn>
              <button onClick={() => handleDelete(m.id)} style={{ border: "none", background: "none", cursor: "pointer" }}><Trash2 size={14} color="#D64545" /></button>
            </div>
          ))}
        </div>
        <PrimaryBtn style={{ marginTop: 12 }}><Plus size={14} /> Add Medicine</PrimaryBtn>
      </div>
    </div>
  );
}
