import React from "react";
import { CircleDot, Star, Pill, Package } from "lucide-react";

export const STATUS_META = {
  in_stock: { label: "In Stock", color: "#1F8A70", bg: "#E7F5F0" },
  low_stock: { label: "Low Stock", color: "#B8791E", bg: "#FBF1DF" },
  out_of_stock: { label: "Out of Stock", color: "#B23B3B", bg: "#FBEAEA" },
};

export const Capsule = ({ children, style }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 6, padding: "4px 12px", borderRadius: 999,
    fontSize: 12, fontWeight: 600, fontFamily: "'IBM Plex Mono', monospace", letterSpacing: 0.2, ...style,
  }}>{children}</span>
);

export const StockBadge = ({ status }) => {
  const m = STATUS_META[status] || STATUS_META.out_of_stock;
  return (
    <Capsule style={{ color: m.color, background: m.bg }}>
      <CircleDot size={10} style={{ animation: status === "in_stock" ? "pulse 1.8s infinite" : "none" }} />
      {m.label}
    </Capsule>
  );
};

export const Stars = ({ rating }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: 3, color: "#F2A73B" }}>
    <Star size={13} fill="#F2A73B" strokeWidth={0} />
    <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12.5, color: "#4A5A63" }}>{rating}</span>
  </span>
);

export const PrimaryBtn = ({ children, onClick, style, disabled, full, type = "button" }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    style={{
      background: disabled ? "#B9C6CB" : "linear-gradient(90deg,#1D6FA5,#1F8A70)",
      color: "white", border: "none", borderRadius: 999, padding: "12px 22px",
      fontWeight: 700, fontSize: 14, cursor: disabled ? "not-allowed" : "pointer",
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
      width: full ? "100%" : "auto",
      boxShadow: disabled ? "none" : "0 6px 16px rgba(29,111,165,0.25)", ...style,
    }}
  >{children}</button>
);

export const GhostBtn = ({ children, onClick, style }) => (
  <button onClick={onClick} style={{
    background: "white", color: "#1D6FA5", border: "1.5px solid #CFE1EA", borderRadius: 999,
    padding: "11px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer",
    display: "inline-flex", alignItems: "center", gap: 8, ...style,
  }}>{children}</button>
);

export const MedIcon = ({ color = "#1D6FA5", size = 26 }) => {
  return (
    <div style={{
      width: size + 20, height: size + 20, borderRadius: 14, display: "flex", alignItems: "center",
      justifyContent: "center", background: `${color}17`, flexShrink: 0,
    }}>
      <Pill size={size} color={color} strokeWidth={1.8} />
    </div>
  );
};

export const cardStyle = {
  background: "white", border: "1px solid #EAF0F2", borderRadius: 18, padding: 18, cursor: "pointer",
  boxShadow: "0 1px 2px rgba(20,50,60,0.03)",
};

export const panelStyle = { background: "white", border: "1px solid #EAF0F2", borderRadius: 16, padding: 18, marginTop: 16 };
export const inputStyle = { width: "100%", border: "1.5px solid #EAF0F2", borderRadius: 10, padding: "10px 12px", fontSize: 13.5, outline: "none", boxSizing: "border-box" };
export const qtyBtn = { border: "none", background: "none", width: 32, height: 32, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#1D6FA5" };

export function SectionHead({ eyebrow, title, dark }) {
  return (
    <div>
      <Capsule style={{ background: dark ? "#1D2C35" : "#EAF3F0", color: "#1F8A70" }}>{eyebrow}</Capsule>
      <h2 style={{ fontFamily: "'Fraunces',serif", fontWeight: 600, fontSize: 27, margin: "12px 0 0", color: dark ? "white" : "#16232B" }}>{title}</h2>
    </div>
  );
}

export function EmptyState({ text }) {
  return (
    <div style={{ textAlign: "center", padding: "50px 20px", color: "#8FA1A8" }}>
      <Package size={30} style={{ marginBottom: 10, opacity: 0.5 }} />
      <p style={{ fontSize: 13.5 }}>{text}</p>
    </div>
  );
}

export function PanelTitle({ icon: Icon, title }) {
  return <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 13.5, color: "#16232B", marginBottom: 12 }}><Icon size={15} color="#1F8A70" />{title}</div>;
}

export function SummaryRow({ label, value, bold }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: bold ? 15 : 13, fontWeight: bold ? 800 : 500, color: bold ? "#16232B" : "#5C6F77" }}>
      <span>{label}</span><span style={{ fontFamily: "'IBM Plex Mono',monospace" }}>{value}</span>
    </div>
  );
}
