import React from "react";
import { Pill } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "#101B21", color: "#8FA1A8", padding: "40px 24px 24px" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24 }}>
        <div style={{ maxWidth: 260 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <Pill size={18} color="#1F8A70" />
            <span style={{ color: "white", fontFamily: "'Fraunces',serif", fontWeight: 600, fontSize: 17 }}>MedFinder</span>
          </div>
          <p style={{ fontSize: 12.5, lineHeight: 1.6 }}>Helping you find the right medicine, at the right shop, right now.</p>
        </div>
        {[["Company", ["About", "Contact", "Careers"]], ["Legal", ["Privacy Policy", "Terms & Conditions"]], ["Follow", ["Instagram", "Twitter / X", "Facebook"]]].map(([h, items]) => (
          <div key={h}>
            <div style={{ color: "white", fontWeight: 700, fontSize: 13, marginBottom: 10 }}>{h}</div>
            {items.map((i) => <div key={i} style={{ fontSize: 12.5, margin: "7px 0", cursor: "pointer" }}>{i}</div>)}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid #22323B", marginTop: 30, paddingTop: 18, textAlign: "center", fontSize: 11.5 }}>
        © 2026 MedFinder. Built with the Medicine Availability Finder starter kit.
      </div>
    </footer>
  );
}
