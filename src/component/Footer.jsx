import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Brand */}
        <div style={styles.col}>
          <div style={styles.logo}>🌿 <span style={styles.logoText}>FreshMart</span></div>
          <p style={styles.tagline}>
            Farm-fresh groceries delivered to your doorstep every day. Quality you can taste, prices you'll love.
          </p>
          <div style={styles.socials}>
            {["📘", "📸", "🐦", "▶️"].map((icon, i) => (
              <button key={i} style={styles.socialBtn}>{icon}</button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Quick Links</h4>
          <ul style={styles.linkList}>
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About Us" },
              { to: "/contact", label: "Contact" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} style={styles.footerLink}>
                  → {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Categories</h4>
          <ul style={styles.linkList}>
            {["Fresh Fruits", "Vegetables", "Dairy & Eggs", "Bakery", "Beverages", "Snacks"].map((cat) => (
              <li key={cat}>
                <a href="#" style={styles.footerLink}>→ {cat}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Stay Updated</h4>
          <p style={styles.newsletterText}>Get weekly deals & fresh arrivals in your inbox.</p>
          <div style={styles.subscribeBox}>
            <input
              type="email"
              placeholder="your@email.com"
              style={styles.emailInput}
            />
            <button style={styles.subscribeBtn}>Subscribe</button>
          </div>
          <div style={styles.contactInfo}>
            <p style={styles.contactItem}>📞 +1 (800) 123-4567</p>
            <p style={styles.contactItem}>📧 hello@freshmart.com</p>
            <p style={styles.contactItem}>📍 123 Green Market St, NY</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        <div style={styles.bottomContainer}>
          <p style={styles.copyright}>© 2026 FreshMart. All rights reserved.</p>
          <div style={styles.bottomLinks}>
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((item) => (
              <a key={item} href="#" style={styles.bottomLink}>{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


const styles = {
  footer: {
    background: "linear-gradient(160deg, #1b5e20 0%, #2e7d32 60%, #388e3c 100%)",
    color: "#fff",
    fontFamily: "'Poppins', sans-serif",
    marginTop: "auto",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "60px 24px 40px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "40px",
  },
  col: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  logo: {
    fontSize: "22px",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  logoText: {
    fontFamily: "'Playfair Display', serif",
    fontWeight: "700",
    fontSize: "22px",
    color: "#a5d6a7",
  },
  tagline: {
    color: "#c8e6c9",
    fontSize: "14px",
    lineHeight: "1.7",
    margin: 0,
  },
  socials: {
    display: "flex",
    gap: "8px",
    marginTop: "4px",
  },
  socialBtn: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "8px",
    padding: "8px 10px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background 0.2s",
  },
  colTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "17px",
    fontWeight: "700",
    color: "#a5d6a7",
    margin: "0 0 6px 0",
    letterSpacing: "0.3px",
  },
  linkList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  footerLink: {
    color: "#c8e6c9",
    textDecoration: "none",
    fontSize: "14px",
    transition: "color 0.2s",
  },
  newsletterText: {
    color: "#c8e6c9",
    fontSize: "13px",
    margin: 0,
  },
  subscribeBox: {
    display: "flex",
    gap: "0",
    borderRadius: "24px",
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.25)",
  },
  emailInput: {
    flex: 1,
    padding: "10px 14px",
    background: "rgba(255,255,255,0.1)",
    border: "none",
    color: "#fff",
    fontSize: "13px",
    outline: "none",
  },
  subscribeBtn: {
    background: "#66bb6a",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  contactInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginTop: "4px",
  },
  contactItem: {
    color: "#c8e6c9",
    fontSize: "13px",
    margin: 0,
  },
  bottomBar: {
    borderTop: "1px solid rgba(255,255,255,0.15)",
  },
  bottomContainer: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "18px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px",
  },
  copyright: {
    color: "#a5d6a7",
    fontSize: "13px",
    margin: 0,
  },
  bottomLinks: {
    display: "flex",
    gap: "20px",
  },
  bottomLink: {
    color: "#a5d6a7",
    textDecoration: "none",
    fontSize: "13px",
  },
};
