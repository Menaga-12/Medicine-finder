import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PrimaryBtn } from "../components/ui";
import { Field } from "./Login";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(name, email, password, mobile);
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.error || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 380, margin: "50px auto", padding: "0 24px 60px" }}>
      <form onSubmit={submit} style={{ background: "white", border: "1px solid #EAF0F2", borderRadius: 20, padding: 28 }}>
        <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 20, margin: "0 0 16px", color: "#16232B" }}>Create your account</h2>
        <Field label="Full Name" value={name} onChange={setName} placeholder="Priya Sharma" />
        <Field label="Email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <Field label="Mobile Number" value={mobile} onChange={setMobile} placeholder="98765 43210" />
        <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />
        {error && <p style={{ color: "#B23B3B", fontSize: 12.5, margin: "0 0 12px" }}>{error}</p>}
        <PrimaryBtn full type="submit" disabled={loading}>{loading ? "Creating account…" : "Create Account"}</PrimaryBtn>
        <p style={{ fontSize: 12.5, textAlign: "center", marginTop: 14, color: "#5C6F77" }}>
          Already have an account? <a href="/login" style={{ color: "#1D6FA5", fontWeight: 700 }}>Login</a>
        </p>
      </form>
    </div>
  );
}
