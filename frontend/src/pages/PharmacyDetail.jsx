import React, { useEffect, useState } from "react";
import { useParams, useSearchParams, useNavigate, Link } from "react-router-dom";
import { Building2, MapPin, Clock, Phone, Navigation, Truck, ShoppingCart, ChevronRight } from "lucide-react";
import { getPharmacy, getPharmacyInventory } from "../api/pharmacies";
import { useCart } from "../context/CartContext";
import { MedIcon, StockBadge, Stars, GhostBtn, PrimaryBtn, SectionHead } from "../components/ui";

export default function PharmacyDetail() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const medId = params.get("medId");
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [pharmacy, setPharmacy] = useState(null);
  const [inventory, setInventory] = useState([]);

  useEffect(() => {
    getPharmacy(id).then(setPharmacy).catch(() => {});
    getPharmacyInventory(id).then(setInventory).catch(() => {});
  }, [id]);

  if (!pharmacy) return <div style={{ padding: 60, textAlign: "center", color: "#8FA1A8" }}>Loading pharmacy…</div>;

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#8FA1A8" }}>
        <Link to="/" style={{ color: "#8FA1A8" }}>Home</Link><ChevronRight size={11} /><span>Pharmacies</span><ChevronRight size={11} /><span style={{ color: "#16232B", fontWeight: 700 }}>{pharmacy.name}</span>
      </div>

      <div style={{ background: "linear-gradient(135deg,#1D6FA5,#1F8A70)", borderRadius: 22, padding: 28, color: "white", marginTop: 18, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 18 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Building2 size={22} />
            <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 24, margin: 0 }}>{pharmacy.name}</h1>
          </div>
          <p style={{ fontSize: 13, opacity: 0.9, margin: "10px 0 4px" }}><MapPin size={12} style={{ verticalAlign: -1 }} /> {pharmacy.address}</p>
          <p style={{ fontSize: 13, opacity: 0.9, margin: "4px 0" }}><Clock size={12} style={{ verticalAlign: -1 }} /> {pharmacy.opening_hours} {pharmacy.is_24_7 ? "· Open 24/7" : ""}</p>
          <p style={{ fontSize: 13, opacity: 0.9, margin: "4px 0" }}><Phone size={12} style={{ verticalAlign: -1 }} /> {pharmacy.phone}</p>
          <div style={{ marginTop: 12 }}><Stars rating={pharmacy.rating} /></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, justifyContent: "center" }}>
          <GhostBtn onClick={() => alert("Opens Google Maps directions once GOOGLE_MAPS_API_KEY is set in backend/.env")} style={{ background: "white" }}><Navigation size={14} /> Get Directions</GhostBtn>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "10px 14px", fontSize: 12.5 }}>
            <Truck size={13} style={{ verticalAlign: -2 }} /> {pharmacy.delivery_available ? `Delivery in ~${pharmacy.delivery_time_minutes} min` : "No home delivery"}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 34 }}>
        <SectionHead eyebrow="Inventory" title="Available medicines" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
          {inventory.map((item) => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 16px", borderRadius: 14, background: String(item.id) === medId ? "#EAF3F0" : "white", border: "1px solid " + (String(item.id) === medId ? "#1F8A70" : "#EAF0F2"), flexWrap: "wrap" }}>
              <MedIcon color="#1D6FA5" size={18} />
              <div style={{ flex: 1, minWidth: 160 }}>
                <div onClick={() => navigate(`/medicine/${item.id}`)} style={{ fontWeight: 700, fontSize: 13.5, color: "#16232B", cursor: "pointer" }}>{item.name}</div>
                <div style={{ fontSize: 11.5, color: "#8FA1A8" }}>{item.category}</div>
              </div>
              <StockBadge status={item.stock_status} />
              <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, color: "#1D6FA5" }}>₹{item.price}</span>
              <PrimaryBtn disabled={item.stock_status === "out_of_stock"} onClick={() => addToCart({ id: item.id, name: item.name, price: item.price }, pharmacy.id, 1)} style={{ padding: "8px 16px", fontSize: 12.5 }}>
                <ShoppingCart size={13} /> Add
              </PrimaryBtn>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
