import React from "react";
import "./Footer.css";

export default function Footer() {
  // ✅ Get logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const name = user?.name || "Guest";

  return (
    <footer className="glass-footer">
      <div className="footer-container">
        
        {/* LEFT: Branding */}
        <div className="footer-left">
          <div className="footer-logo">
            <span className="footer-dot"></span>
            <span className="footer-brand-text">Analytics</span>
          </div>
        </div>

        {/* CENTER: Copyright */}
        <div className="footer-center">
          <p className="footer-copy">
            © {new Date().getFullYear()} —{" "}
            <span className="highlight">E-Commerce Analytics Platform</span>
            <br />
            <span className="dev-credit">High Performance Data Stream</span>
          </p>
        </div>

        {/* RIGHT: Developer Credit */}
        <div className="footer-right">
          <div className="dev-tag">
            DEVELOPED_BY: <span className="dev-name">{name}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
