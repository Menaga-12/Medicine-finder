import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, BadgeCheck, ChevronRight, Pill, MapPin, TrendingUp, Truck, Users, Zap, Shield, AlertTriangle } from "lucide-react";
import { getMedicines } from "../api/medicines";
import { Capsule, PrimaryBtn, SectionHead, MedIcon, Stars, cardStyle } from "../components/ui";
import Footer from "../components/Footer";

const REVIEWS = [
  { name: "Priya S.", text: "Found my mother's medicine at a shop 5 minutes away. The stock status was accurate — saved me a wasted trip.", rating: 5 },
  { name: "Arun K.", text: "Delivery arrived faster than the app estimated. Price comparison across pharmacies is genuinely useful.", rating: 5 },
  { name: "Meena R.", text: "Good app overall, wish more small pharmacies in my area were listed yet.", rating: 4 },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMedicines().then(setMedicines).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const suggestions = query.length > 0 ? medicines.filter((m) => m.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5) : [];

  return (
    <div>
      <section style={{ background: "radial-gradient(circle at 15% 20%, #EAF3F0 0%, #FFFFFF 55%)", padding: "72px 24px 56px", textAlign: "center" }}>
        <Capsule style={{ background: "#EAF3F0", color: "#1F8A70", margin: "0 auto 20px" }}>
          <BadgeCheck size={12} /> 240+ pharmacies live-tracked near you
        </Capsule>
        <h1 style={{ fontFamily: "'Fraunces',serif", fontWeight: 600, fontSize: "clamp(32px,5vw,54px)", color: "#16232B", margin: "0 0 14px", lineHeight: 1.12, letterSpacing: -0.5 }}>
          Find Your Medicine<br /><span style={{ color: "#1F8A70" }}>Nearby in Seconds</span>
        </h1>
        <p style={{ color: "#5C6F77", fontSize: 16.5, maxWidth: 480, margin: "0 auto 34px" }}>
          Search once, compare stock and price across every pharmacy around you, and get it delivered home.
        </p>

        <div style={{ maxWidth: 560, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", background: "white", borderRadius: 999, padding: "6px 6px 6px 22px", boxShadow: "0 14px 40px rgba(20,60,70,0.14)", border: "1px solid #E4EEF0" }}>
            <Search size={19} color="#8FA1A8" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for Paracetamol, Azithromycin, ORS..."
              style={{ flex: 1, border: "none", outline: "none", padding: "12px 14px", fontSize: 14.5 }}
              onKeyDown={(e) => e.key === "Enter" && navigate(`/search?q=${encodeURIComponent(query)}`)} />
            <PrimaryBtn onClick={() => navigate(`/search?q=${encodeURIComponent(query)}`)} style={{ padding: "12px 24px" }}><Search size={15} /> Search</PrimaryBtn>
          </div>
          {suggestions.length > 0 && (
            <div style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0, background: "white", borderRadius: 16, boxShadow: "0 14px 34px rgba(20,50,60,0.16)", border: "1px solid #EAF0F2", textAlign: "left", overflow: "hidden", zIndex: 10 }}>
              {suggestions.map((m) => (
                <div key={m.id} onClick={() => navigate(`/medicine/${m.id}`)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 18px", cursor: "pointer", borderBottom: "1px solid #F2F6F7" }}>
                  <Pill size={15} color="#1D6FA5" />
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: "#33454D" }}>{m.name}</span>
                  <span style={{ marginLeft: "auto", fontSize: 12, color: "#8FA1A8" }}>{m.category}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 28, justifyContent: "center", marginTop: 40, flexWrap: "wrap" }}>
          {[["4,900+", "Medicines tracked"], ["24 min", "Avg. delivery"], ["4.6★", "Avg. pharmacy rating"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 22, fontWeight: 700, color: "#16232B" }}>{n}</div>
              <div style={{ fontSize: 12.5, color: "#8FA1A8" }}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 24px" }}>
        <SectionHead eyebrow="Popular right now" title="Frequently searched medicines" />
        {loading ? <p style={{ color: "#8FA1A8", marginTop: 20 }}>Loading medicines…</p> : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 18, marginTop: 28 }}>
            {medicines.map((m) => (
              <div key={m.id} style={cardStyle} onClick={() => navigate(`/medicine/${m.id}`)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <MedIcon color="#1D6FA5" />
                  {!!m.prescription_required && <Capsule style={{ background: "#FBEAEA", color: "#B23B3B" }}>Rx</Capsule>}
                </div>
                <h3 style={{ fontSize: 15.5, fontWeight: 700, color: "#16232B", margin: "14px 0 4px", fontFamily: "'Fraunces',serif" }}>{m.name}</h3>
                <p style={{ fontSize: 12.5, color: "#8FA1A8", margin: "0 0 12px" }}>{m.category}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, color: "#1D6FA5" }}>from ₹{m.base_price}</span>
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: "#1F8A70", display: "flex", alignItems: "center", gap: 3 }}>Find Nearby <ChevronRight size={13} /></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section style={{ background: "#F6FAF9", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <SectionHead eyebrow="Stay well" title="Health tips for the season" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18, marginTop: 28 }}>
            {[
              { icon: Zap, t: "Store medicines below 25°C", d: "Heat and humidity break down active ingredients faster than the printed expiry date suggests." },
              { icon: Shield, t: "Never skip antibiotic courses", d: "Stopping early lets resistant bacteria survive and return stronger." },
              { icon: AlertTriangle, t: "Check interactions before combining", d: "Ask your pharmacist before mixing new medicines with existing prescriptions." },
            ].map((t, i) => (
              <div key={i} style={{ background: "white", borderRadius: 18, padding: 24, border: "1px solid #EAF0F2" }}>
                <t.icon size={22} color="#1F8A70" />
                <h4 style={{ fontSize: 15, fontWeight: 700, margin: "14px 0 6px", color: "#16232B" }}>{t.t}</h4>
                <p style={{ fontSize: 13, color: "#6C7D84", lineHeight: 1.55, margin: 0 }}>{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 24px" }}>
        <SectionHead eyebrow="Why MedFinder" title="Built around what pharmacies actually have" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 18, marginTop: 28 }}>
          {[[MapPin, "Live nearby stock", "Real-time availability, not a static catalogue."],
            [TrendingUp, "Transparent pricing", "Compare prices across every pharmacy before you buy."],
            [Truck, "Home delivery", "Order from a pharmacy that has it in stock, right now."],
            [Users, "Verified pharmacies", "Every listed shop is licence-checked and rated by real customers."]].map(([Icon, t, d], i) => (
            <div key={i} style={{ padding: 22 }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: "#EAF3F0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={20} color="#1F8A70" />
              </div>
              <h4 style={{ fontSize: 15, fontWeight: 700, margin: "14px 0 6px", color: "#16232B" }}>{t}</h4>
              <p style={{ fontSize: 13, color: "#6C7D84", margin: 0, lineHeight: 1.5 }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#16232B", padding: "56px 24px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <SectionHead eyebrow="Customers" title="What people are saying" dark />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 18, marginTop: 28 }}>
            {REVIEWS.map((r, i) => (
              <div key={i} style={{ background: "#1D2C35", borderRadius: 16, padding: 22 }}>
                <Stars rating={r.rating} />
                <p style={{ color: "#C7D3D7", fontSize: 13.5, lineHeight: 1.6, margin: "12px 0" }}>{r.text}</p>
                <span style={{ color: "white", fontWeight: 700, fontSize: 13 }}>{r.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
