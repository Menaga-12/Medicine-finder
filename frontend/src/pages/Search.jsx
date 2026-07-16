import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search as SearchIcon, MapPin, Clock, Filter } from "lucide-react";
import { getMedicines, getPharmaciesForMedicine } from "../api/medicines";
import { MedIcon, StockBadge, Stars, EmptyState } from "../components/ui";

export default function Search() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const [query, setQuery] = useState(q);
  const [medicines, setMedicines] = useState([]);
  const [filters, setFilters] = useState({ maxDist: 10, avail: "all", sort: "distance" });

  useEffect(() => setQuery(q), [q]);
  useEffect(() => {
    getMedicines(q).then(setMedicines).catch(() => {});
  }, [q]);

  const submit = () => setParams({ q: query });

  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 24px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", background: "white", border: "1px solid #E4EEF0", borderRadius: 999, padding: "6px 6px 6px 18px", boxShadow: "0 4px 16px rgba(20,50,60,0.06)", marginBottom: 26 }}>
        <SearchIcon size={17} color="#8FA1A8" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Search medicines..." style={{ flex: 1, border: "none", outline: "none", padding: "11px 12px", fontSize: 14 }} />
      </div>

      <div className="mf-search-grid" style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 26 }}>
        <aside>
          <FilterBlock title="Distance">
            {[2, 5, 10, 20].map((d) => <FilterChip key={d} active={filters.maxDist === d} onClick={() => setFilters((f) => ({ ...f, maxDist: d }))}>Within {d} km</FilterChip>)}
          </FilterBlock>
          <FilterBlock title="Availability">
            {[["all", "All"], ["in_stock", "In Stock"], ["low_stock", "Low Stock"]].map(([k, l]) => <FilterChip key={k} active={filters.avail === k} onClick={() => setFilters((f) => ({ ...f, avail: k }))}>{l}</FilterChip>)}
          </FilterBlock>
          <FilterBlock title="Sort by">
            {[["distance", "Nearest"], ["price", "Lowest Price"], ["rating", "Top Rated"]].map(([k, l]) => <FilterChip key={k} active={filters.sort === k} onClick={() => setFilters((f) => ({ ...f, sort: k }))}>{l}</FilterChip>)}
          </FilterBlock>
        </aside>

        <div>
          <p style={{ fontSize: 13, color: "#8FA1A8", marginBottom: 14 }}>{medicines.length} medicine{medicines.length !== 1 ? "s" : ""} found</p>
          {medicines.length === 0 && <EmptyState text="No medicines match that search." />}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {medicines.map((m) => <MedicineResultBlock key={m.id} medicine={m} navigate={navigate} filters={filters} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function MedicineResultBlock({ medicine, navigate, filters }) {
  const [rows, setRows] = useState(null);

  useEffect(() => {
    getPharmaciesForMedicine(medicine.id).then(setRows).catch(() => setRows([]));
  }, [medicine.id]);

  let list = (rows || []).filter((r) => filters.avail === "all" || r.stock_status === filters.avail);
  if (filters.sort === "distance") list = [...list];
  if (filters.sort === "price") list = [...list].sort((a, b) => a.price - b.price);
  if (filters.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ background: "white", border: "1px solid #EAF0F2", borderRadius: 18, padding: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }} onClick={() => navigate(`/medicine/${medicine.id}`)}>
        <MedIcon color="#1D6FA5" size={22} />
        <div>
          <h3 style={{ margin: 0, fontFamily: "'Fraunces',serif", fontSize: 17, color: "#16232B" }}>{medicine.name}</h3>
          <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#8FA1A8" }}>{medicine.generic_name} · {medicine.category}</p>
        </div>
      </div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
        {rows === null && <p style={{ fontSize: 12.5, color: "#8FA1A8" }}>Loading nearby pharmacies…</p>}
        {rows !== null && list.length === 0 && <p style={{ fontSize: 12.5, color: "#B23B3B" }}>No nearby pharmacy matches your filters.</p>}
        {list.map((p) => (
          <div key={p.id} onClick={() => navigate(`/pharmacy/${p.id}?medId=${medicine.id}`)}
            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", borderRadius: 12, background: "#F8FBFA", cursor: "pointer", gap: 12, flexWrap: "wrap" }}>
            <div style={{ minWidth: 180 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: "#16232B" }}>{p.name}</div>
              <div style={{ fontSize: 12, color: "#8FA1A8", display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}><MapPin size={11} /> {p.address} · <Stars rating={p.rating} /></div>
            </div>
            <StockBadge status={p.stock_status} />
            <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontWeight: 700, color: "#1D6FA5", fontSize: 14 }}>₹{p.price}</span>
            <span style={{ fontSize: 11.5, color: "#8FA1A8", display: "flex", alignItems: "center", gap: 4 }}><Clock size={11} />{p.opening_hours}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FilterBlock({ title, children }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#8FA1A8", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8, display: "flex", alignItems: "center", gap: 5 }}><Filter size={11} />{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>{children}</div>
    </div>
  );
}
function FilterChip({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{ textAlign: "left", padding: "7px 12px", borderRadius: 10, border: "1px solid " + (active ? "#1D6FA5" : "#EAF0F2"), background: active ? "#EAF3F0" : "white", color: active ? "#1D6FA5" : "#5C6F77", fontSize: 12.5, fontWeight: 600, cursor: "pointer" }}>{children}</button>
  );
}
