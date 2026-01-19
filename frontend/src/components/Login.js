import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // ✅ Save user (simple auth)
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ Redirect to dashboard
      navigate("/overview");

    } catch (err) {
      setError("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to your analytics dashboard</p>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={styles.footerText}>
          Don’t have an account?{" "}
          <Link to="/signup" style={styles.link}>
            Sign Up
          </Link>
        </p>

        <Link to="/" style={styles.backHome}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "radial-gradient(circle at top, #1e293b, #020617)",
    fontFamily: "Inter, sans-serif",
  },
  card: {
    width: "420px",
    background: "#020617",
    border: "1px solid #1e293b",
    borderRadius: "16px",
    padding: "40px",
    boxShadow: "0 0 40px rgba(16,185,129,0.15)",
  },
  title: {
    color: "#10b981",
    fontSize: "28px",
    fontWeight: "800",
    textAlign: "center",
  },
  subtitle: {
    color: "#94a3b8",
    textAlign: "center",
    marginBottom: "30px",
  },
  error: {
    background: "#450a0a",
    color: "#fecaca",
    padding: "10px",
    borderRadius: "8px",
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "14px",
  },
  form: { display: "flex", flexDirection: "column", gap: "18px" },
  input: {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #1e293b",
    background: "#020617",
    color: "#fff",
    fontSize: "14px",
  },
  button: {
    background: "#10b981",
    border: "none",
    padding: "14px",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
  },
  footerText: {
    marginTop: "20px",
    color: "#94a3b8",
    textAlign: "center",
    fontSize: "14px",
  },
  link: {
    color: "#10b981",
    textDecoration: "none",
    fontWeight: "600",
  },
  backHome: {
    display: "block",
    marginTop: "24px",
    textAlign: "center",
    color: "#64748b",
    fontSize: "13px",
    textDecoration: "none",
  },
};
