import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Pill, ShoppingCart, User, LogOut, Package } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { PrimaryBtn } from "./ui";

export default function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const rowStyle = { display: "flex", alignItems: "center", gap: 8, padding: "9px 10px", borderRadius: 8, fontSize: 13.5, fontWeight: 600, color: "#33454D", cursor: "pointer" };

  return (
    <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid #EAF0F2" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: "50% 50% 50% 8px", background: "linear-gradient(135deg,#1D6FA5,#1F8A70)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Pill size={20} color="white" strokeWidth={2} />
          </div>
          <span style={{ fontFamily: "'Fraunces',serif", fontWeight: 600, fontSize: 20, color: "#16232B" }}>MedFinder</span>
        </Link>

        <nav className="mf-nav" style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 14.5, fontWeight: 600, color: "#4A5A63" }}>
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/pharmacy-dashboard">Pharmacy Login</Link>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => navigate("/cart")} style={{ position: "relative", background: "#EAF3F0", border: "none", width: 40, height: 40, borderRadius: 12, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ShoppingCart size={18} color="#1F8A70" />
            {count > 0 && (
              <span style={{ position: "absolute", top: -4, right: -4, background: "#D64545", color: "white", fontSize: 10, fontWeight: 700, borderRadius: 999, width: 17, height: 17, display: "flex", alignItems: "center", justifyContent: "center" }}>{count}</span>
            )}
          </button>
          {user ? (
            <div style={{ position: "relative" }}>
              <button onClick={() => setOpen(!open)} style={{ background: "#1D6FA5", color: "white", border: "none", width: 40, height: 40, borderRadius: "50%", cursor: "pointer", fontWeight: 700, fontSize: 14, fontFamily: "'Fraunces',serif" }}>{user.name[0]}</button>
              {open && (
                <div style={{ position: "absolute", right: 0, top: 48, background: "white", borderRadius: 12, boxShadow: "0 12px 30px rgba(20,40,50,0.15)", padding: 8, width: 180, border: "1px solid #EAF0F2" }}>
                  <div onClick={() => { navigate("/profile"); setOpen(false); }} style={rowStyle}><User size={15} /> Profile</div>
                  <div onClick={() => { navigate("/profile"); setOpen(false); }} style={rowStyle}><Package size={15} /> Orders</div>
                  <div onClick={() => { logout(); setOpen(false); navigate("/"); }} style={{ ...rowStyle, color: "#B23B3B" }}><LogOut size={15} /> Logout</div>
                </div>
              )}
            </div>
          ) : (
            <PrimaryBtn onClick={() => navigate("/login")} style={{ padding: "9px 18px" }}>Login</PrimaryBtn>
          )}
        </div>
      </div>
    </header>
  );
}
