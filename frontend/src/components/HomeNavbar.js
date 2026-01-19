import { useState } from "react";
import { Link } from "react-router-dom";
import "./HomeNavbar.css";

export default function HomeNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="home-navbar">
      <div className="nav-brand">
        <Link to="/" className="logo">EcomAnalytics</Link>
      </div>

      {/* Navigation Links */}
      <div className={`home-nav-links ${isOpen ? "active" : ""}`}>
        <a href="#features" onClick={() => setIsOpen(false)}>Features</a>
        <a href="#analytics" onClick={() => setIsOpen(false)}>Analytics</a>
        <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        
        {/* Actions inside menu for mobile */}
        <div className="mobile-actions">
           <Link to="/login" className="btn outline">Login</Link>
           <Link to="/signup" className="btn primary">Sign Up</Link>
        </div>
      </div>

      {/* Desktop Actions */}
      <div className="home-actions">
        <Link to="/login" className="btn outline">Login</Link>
        <Link to="/signup" className="btn primary">Sign Up</Link>
      </div>

      {/* Hamburger Menu Icon */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
        <span className={isOpen ? "bar open" : "bar"}></span>
      </div>
    </nav>
  );
}