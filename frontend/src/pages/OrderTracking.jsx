import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Truck, Check } from "lucide-react";
import { getOrder } from "../api/orders";
import { EmptyState, GhostBtn, Capsule } from "../components/ui";

const STAGES = [
  ["order_placed", "Order Placed"],
  ["confirmed", "Confirmed"],
  ["packed", "Packed"],
  ["out_for_delivery", "Out for Delivery"],
  ["delivered", "Delivered"],
];

export default function OrderTracking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    let interval;
    const load = () => getOrder(id).then(setOrder).catch(() => {});
    load();
    interval = setInterval(load, 5000); // poll every 5s for status changes
    return () => clearInterval(interval);
  }, [id]);

  if (!order) return <div style={{ padding: 60, textAlign: "center" }}><EmptyState text="Loading order…" /></div>;

  const idx = STAGES.findIndex(([key]) => key === order.status);

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 24px 60px" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: "#EAF3F0", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <Truck size={30} color="#1F8A70" />
        </div>
        <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 24, color: "#16232B", margin: 0 }}>Order #{order.id}</h1>
        <p style={{ color: "#8FA1A8", fontSize: 13, marginTop: 6 }}>{order.pharmacy_name} · ₹{order.total}</p>
      </div>

      <div style={{ marginTop: 40, position: "relative", paddingLeft: 26 }}>
        <div style={{ position: "absolute", left: 9, top: 6, bottom: 20, width: 2, background: "#EAF0F2" }} />
        {STAGES.map(([key, label], i) => (
          <div key={key} style={{ position: "relative", marginBottom: 30, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ position: "absolute", left: -26, width: 20, height: 20, borderRadius: "50%", background: i <= idx ? "#1F8A70" : "white", border: "2.5px solid " + (i <= idx ? "#1F8A70" : "#D6E2E4"), display: "flex", alignItems: "center", justifyContent: "center" }}>
              {i <= idx && <Check size={11} color="white" />}
            </div>
            <span style={{ fontWeight: i === idx ? 800 : 600, color: i <= idx ? "#16232B" : "#B9C6CB", fontSize: 14.5 }}>{label}</span>
            {i === idx && <Capsule style={{ background: "#EAF3F0", color: "#1F8A70" }}>Current</Capsule>}
          </div>
        ))}
      </div>
      <GhostBtn onClick={() => navigate("/")} style={{ marginTop: 10 }}>Continue Shopping</GhostBtn>
    </div>
  );
}
