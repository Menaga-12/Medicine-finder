import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Search from "./pages/Search";
import MedicineDetail from "./pages/MedicineDetail";
import PharmacyDetail from "./pages/PharmacyDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderTracking from "./pages/OrderTracking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import PharmacyDashboard from "./pages/PharmacyDashboard";

export default function App() {
  return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: "#FFFFFF", minHeight: "100vh", color: "#16232B" }}>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/medicine/:id" element={<MedicineDetail />} />
        <Route path="/pharmacy/:id" element={<PharmacyDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/tracking/:id" element={<OrderTracking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
      </Routes>
    </div>
  );
}
