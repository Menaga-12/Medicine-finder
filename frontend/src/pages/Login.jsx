import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PrimaryBtn, inputStyle } from "../components/ui";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 380, margin: "50px auto", padding: "0 24px 60px" }}>
      <form onSubmit={submit} style={{ background: "white", border: "1px solid #EAF0F2", borderRadius: 20, padding: 28 }}>
        <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 20, margin: "0 0 16px", color: "#16232B" }}>Welcome back</h2>
        <Field label="Email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
        {error && <p style={{ color: "#B23B3B", fontSize: 12.5, margin: "0 0 12px" }}>{error}</p>}
        <p style={{ fontSize: 11.5, color: "#8FA1A8", margin: "-4px 0 14px" }}>
          Demo: priya@example.com / password123 (customer), admin@medfinder.com (admin), apollo@medfinder.com (pharmacy)
        </p>
        <PrimaryBtn full type="submit" disabled={loading}>{loading ? "Logging in…" : "Login"}</PrimaryBtn>
        <p style={{ fontSize: 12.5, textAlign: "center", marginTop: 14, color: "#5C6F77" }}>
          No account? <a href="/register" style={{ color: "#1D6FA5", fontWeight: 700 }}>Register</a>
        </p>
      </form>
    </div>
  );
}

export function Field({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 11.5, fontWeight: 700, color: "#8FA1A8", textTransform: "uppercase", letterSpacing: 0.4 }}>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} style={{ ...inputStyle, marginTop: 5 }} required />
    </div>
  );
}
