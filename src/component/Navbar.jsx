import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact Us" },
  ];

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          🌿 <span style={styles.logoText}>FreshMart</span>
        </Link>

        {/* Desktop Links */}
        <ul style={styles.navLinks}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                style={{
                  ...styles.navLink,
                  ...(location.pathname === link.path ? styles.activeLink : {}),
                }}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span style={styles.activeDot} />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Cart & CTA */}
        <div style={styles.navActions}>
          <button style={styles.cartBtn}>🛒 Cart <span style={styles.cartBadge}>3</span></button>
          <button style={styles.shopBtn}>Shop Now</button>
        </div>

        {/* Hamburger */}
        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                ...styles.mobileLink,
                ...(location.pathname === link.path ? styles.mobileLinkActive : {}),
              }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <button style={{ ...styles.shopBtn, marginTop: "12px", width: "100%" }}>
            Shop Now
          </button>
        </div>
      )}
    </nav>
  );
}


const styles = {
  nav: {
    background: "#fff",
    borderBottom: "2px solid #e8f5e9",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxShadow: "0 2px 20px rgba(56,142,60,0.08)",
    fontFamily: "'Poppins', sans-serif",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
    fontSize: "22px",
  },
  logoText: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: "700",
    color: "#2e7d32",
    letterSpacing: "-0.5px",
  },
  navLinks: {
    display: "flex",
    listStyle: "none",
    gap: "36px",
    margin: 0,
    padding: 0,
  },
  navLink: {
    textDecoration: "none",
    color: "#555",
    fontWeight: "500",
    fontSize: "15px",
    position: "relative",
    paddingBottom: "4px",
    transition: "color 0.2s",
  },
  activeLink: {
    color: "#2e7d32",
    fontWeight: "600",
  },
  activeDot: {
    position: "absolute",
    bottom: "-4px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#2e7d32",
    display: "block",
  },
  navActions: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  cartBtn: {
    background: "#f1f8e9",
    border: "1px solid #c8e6c9",
    borderRadius: "24px",
    padding: "8px 16px",
    cursor: "pointer",
    fontSize: "14px",
    color: "#2e7d32",
    fontWeight: "600",
    position: "relative",
  },
  cartBadge: {
    background: "#e53935",
    color: "#fff",
    borderRadius: "50%",
    padding: "1px 6px",
    fontSize: "11px",
    marginLeft: "4px",
  },
  shopBtn: {
    background: "linear-gradient(135deg, #2e7d32, #66bb6a)",
    color: "#fff",
    border: "none",
    borderRadius: "24px",
    padding: "10px 22px",
    fontWeight: "700",
    fontSize: "14px",
    cursor: "pointer",
    letterSpacing: "0.3px",
  },
  hamburger: {
    display: "none",
    background: "none",
    border: "none",
    fontSize: "22px",
    cursor: "pointer",
    color: "#2e7d32",
  },
  mobileMenu: {
    background: "#fff",
    borderTop: "1px solid #e8f5e9",
    padding: "16px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  mobileLink: {
    textDecoration: "none",
    color: "#555",
    padding: "12px 0",
    fontSize: "16px",
    fontWeight: "500",
    borderBottom: "1px solid #f5f5f5",
    display: "block",
  },
  mobileLinkActive: {
    color: "#2e7d32",
    fontWeight: "700",
  },
};
