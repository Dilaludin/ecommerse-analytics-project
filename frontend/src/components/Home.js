import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";


/* ---------- ANIMATION WRAPPER ---------- */
const ScrollReveal = ({ children, direction = "up" }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 50 : 0,
      x: direction === "left" ? -50 : direction === "right" ? 50 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.div ref={ref} initial="hidden" animate={controls} variants={variants}>
      {children}
    </motion.div>
  );
};

export default function Home() {
  return (
    <div style={styles.page}>
      {/* NAVBAR */}
<nav style={styles.navbar}>
  <div style={styles.navLogo}>Analytics</div>

  <div>
    <Link to="/login" style={styles.loginBtn}>
      Login
    </Link>

    <Link to="/signup" style={styles.signupBtn}>
      Sign Up
    </Link>
  </div>
</nav>


      {/* HERO */}
      <header style={styles.hero}>
        <ScrollReveal>
          <h1 style={styles.title}>Decode Your Store’s DNA</h1>
          <p style={styles.subtitle}>
            A MERN-powered analytics pipeline that converts raw e-commerce
            database logs into real-time business intelligence.
          </p>
        </ScrollReveal>
      </header>

      {/* CONTENT */}
      <section style={styles.section}>

        {/* RAW DATA */}
        <div style={styles.zigzagRow}>
          <ScrollReveal direction="left">
            <div style={styles.textContent}>
              <span style={styles.tag}>Source Layer</span>
              <h2>Raw E-Commerce Data</h2>
              <p>
                Orders, users, and transactions are stored as raw MongoDB
                documents directly from your store.
              </p>
              <div style={styles.codeContainer}>
                <div style={styles.codeHeader}>orders.collection</div>
                <pre style={styles.codeBlock}>
{`{
  orderId: ObjectId("64fa..."),
  userId: "U102",
  totalAmount: 4599,
  payment: "UPI",
  status: "Delivered",
  createdAt: "2026-01-12"
}`}
                </pre>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4248/4248443.png"
              alt="Raw Database"
              style={styles.sideImage}
            />
          </ScrollReveal>
        </div>

        {/* DATABASE STRUCTURE */}
        <div style={{ ...styles.zigzagRow, flexDirection: "row-reverse" }}>
          <ScrollReveal direction="right">
            <div style={styles.textContent}>
              <span style={styles.tag}>Storage Layer</span>
              <h2>MongoDB Schema Design</h2>
              <p>
                Structured collections improve performance and analytics accuracy.
              </p>
              <ul style={styles.featureList}>
                <li>• Users Collection</li>
                <li>• Orders Collection</li>
                <li>• Products Collection</li>
                <li>• Payments Collection</li>
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left">
            <img
              src="https://cdn-icons-png.flaticon.com/512/873/873120.png"
              alt="Database Schema"
              style={styles.sideImage}
            />
          </ScrollReveal>
        </div>

        {/* PROCESSING */}
        <div style={styles.zigzagRow}>
          <ScrollReveal direction="left">
            <div style={styles.textContent}>
              <span style={styles.tag}>Engine Layer</span>
              <h2>Data Processing & Aggregation</h2>
              <p>
                Node.js aggregation pipelines calculate KPIs like revenue,
                churn, and category performance.
              </p>
              <pre style={styles.codeBlock}>
{`$group: {
  _id: "$category",
  totalRevenue: { $sum: "$amount" }
}`}
              </pre>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4712/4712100.png"
              alt="Processing Engine"
              style={styles.sideImage}
            />
          </ScrollReveal>
        </div>

        {/* ANALYTICS */}
        <div style={{ ...styles.zigzagRow, flexDirection: "row-reverse" }}>
          <ScrollReveal direction="right">
            <div style={styles.textContent}>
              <span style={styles.tag}>Intelligence Layer</span>
              <h2>Analytics & Insights</h2>
              <p>
                Aggregated data is transformed into charts, trends,
                and predictive insights.
              </p>
              <ul style={styles.featureList}>
                <li>• Revenue Trends</li>
                <li>• Top Products</li>
                <li>• Customer Retention</li>
                <li>• Sales Forecasting</li>
              </ul>
            </div>
          </ScrollReveal>

<ScrollReveal direction="left">
  <img
    src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
    alt="Pie Chart Analytics"
    style={styles.sideImage}
  />
</ScrollReveal>

        </div>

        {/* BUSINESS VALUE */}
        <div style={styles.zigzagRow}>
          <ScrollReveal direction="left">
            <div style={styles.textContent}>
              <span style={styles.tag}>Business Layer</span>
              <h2>Data-Driven Decisions</h2>
              <p>
                Enable store owners to make smarter decisions using
                accurate, real-time analytics.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135706.png"
              alt="Business Growth"
              style={styles.sideImage}
            />
          </ScrollReveal>
        </div>

      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <div>
            <h3 style={{ color: "#10b981" }}>Raw AnalyticsI</h3>
            <p>Enterprise Analytics Platform</p>
          </div>
          <div style={styles.footerLinks}>
            <span>Docs</span>
            <span>API</span>
            <span>Security</span>
          </div>
        </div>
        <div style={styles.copyright}>
          © 2026 E-Commerce Analytics Platform
        </div>
      </footer>
    </div>
  );
}

/* ---------- STYLES ---------- */
const styles = {
  page: {
    background: "#020617",
    color: "#fff",
    minHeight: "100vh",
    fontFamily: "Inter, sans-serif",
    overflowX: "hidden",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 5%",
    position: "sticky",
    top: 0,
    background: "rgba(2,6,23,0.9)",
    borderBottom: "1px solid #1e293b",
    zIndex: 100,
  },
  navLogo: { fontSize: "24px", fontWeight: "800", color: "#10b981" },
  loginBtn: { background: "none", color: "#fff", border: "none", marginRight: "20px" },
  signupBtn: {
    background: "#10b981",
    border: "none",
    padding: "10px 22px",
    borderRadius: "8px",
    color: "#fff",
    fontWeight: "bold",
  },
  loginBtn: {
  background: "none",
  color: "#fff",
  border: "none",
  marginRight: "20px",
  cursor: "pointer",
  textDecoration: "none",
  fontSize: "14px",
},

signupBtn: {
  background: "#10b981",
  border: "none",
  padding: "10px 22px",
  borderRadius: "8px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  textDecoration: "none",
  fontSize: "14px",
},


  hero: {
    padding: "160px 20px 120px",
    textAlign: "center",
    background: "radial-gradient(circle at 50% -20%, #1e293b, #020617 80%)",
  },
  title: { fontSize: "clamp(48px, 8vw, 82px)", fontWeight: 900 },
  subtitle: {
    maxWidth: "760px",
    margin: "20px auto",
    color: "#94a3b8",
    fontSize: "1.25rem",
  },

  section: { padding: "100px 10%" },
  zigzagRow: {
    display: "flex",
    gap: "80px",
    alignItems: "center",
    marginBottom: "160px",
    flexWrap: "wrap",
  },
  textContent: { flex: 1, minWidth: "320px" },
  tag: {
    color: "#10b981",
    fontSize: "12px",
    fontWeight: 800,
    letterSpacing: "2px",
    textTransform: "uppercase",
  },
  sideImage: {
    width: "100%",
    maxWidth: "460px",
    filter: "drop-shadow(0 0 40px rgba(16,185,129,0.15))",
  },

  codeContainer: {
    marginTop: "24px",
    borderRadius: "12px",
    border: "1px solid #1e293b",
    overflow: "hidden",
  },
  codeHeader: { background: "#1e293b", padding: "8px 16px", fontSize: "12px" },
  codeBlock: {
    background: "#0f172a",
    padding: "20px",
    color: "#38bdf8",
    fontSize: "13px",
    margin: 0,
  },

  featureList: {
    listStyle: "none",
    padding: 0,
    marginTop: "20px",
    color: "#94a3b8",
    lineHeight: "2",
  },

  footer: {
    borderTop: "1px solid #1e293b",
    padding: "80px 10% 40px",
    background: "#010409",
  },
  footerContent: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "40px",
  },
  footerLinks: { display: "flex", gap: "40px", color: "#64748b" },
  copyright: {
    textAlign: "center",
    color: "#475569",
    fontSize: "13px",
    borderTop: "1px solid #0f172a",
    paddingTop: "20px",
  },
};
