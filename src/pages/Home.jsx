import { useState } from "react";

const categories = [
  { icon: "🍎", name: "Fresh Fruits", count: "120+ items", bg: "#fff3e0" },
  { icon: "🥦", name: "Vegetables", count: "200+ items", bg: "#e8f5e9" },
  { icon: "🥛", name: "Dairy & Eggs", count: "80+ items", bg: "#e3f2fd" },
  { icon: "🍞", name: "Bakery", count: "60+ items", bg: "#fce4ec" },
  { icon: "🧃", name: "Beverages", count: "150+ items", bg: "#f3e5f5" },
  { icon: "🍫", name: "Snacks", count: "250+ items", bg: "#fff8e1" },
];

const featured = [
  { name: "Organic Avocados", price: "$4.99", originalPrice: "$6.99", img: "🥑", tag: "Organic", rating: 4.8 },
  { name: "Fresh Strawberries", price: "$3.49", originalPrice: "$4.99", img: "🍓", tag: "Sale", rating: 4.9 },
  { name: "Baby Spinach", price: "$2.99", originalPrice: "$3.99", img: "🌿", tag: "Fresh", rating: 4.7 },
  { name: "Farm Eggs (12pk)", price: "$5.99", originalPrice: "$7.49", img: "🥚", tag: "Local", rating: 4.8 },
  { name: "Whole Milk (1L)", price: "$1.99", originalPrice: "$2.49", img: "🥛", tag: "Daily", rating: 4.6 },
  { name: "Sourdough Bread", price: "$4.49", originalPrice: "$5.99", img: "🍞", tag: "Baked", rating: 4.9 },
];

export default function Home() {
  const [cart, setCart] = useState([]);
  const [added, setAdded] = useState(null);

  const addToCart = (name) => {
    setCart((prev) => [...prev, name]);
    setAdded(name);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <div style={styles.page}>

      {/* ── HERO ── */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.heroBadge}>🌱 100% Organic & Fresh</span>
          <h1 style={styles.heroTitle}>
            Fresh Groceries<br />
            <span style={styles.heroAccent}>Delivered Fast</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Farm-to-doorstep freshness in under 2 hours. Over 2,000+ products from local farms and trusted brands.
          </p>
          <div style={styles.heroActions}>
            <button style={styles.heroPrimary}>Shop Now →</button>
            <button style={styles.heroSecondary}>View Deals 🔥</button>
          </div>
          <div style={styles.heroStats}>
            {[["50K+", "Happy Customers"], ["2000+", "Products"], ["2hr", "Delivery"]].map(([val, label]) => (
              <div key={label} style={styles.stat}>
                <span style={styles.statVal}>{val}</span>
                <span style={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={styles.heroVisual}>
          <div style={styles.heroEmoji}>🛒</div>
          <div style={styles.floatBadge1}>🍎 Fresh Today</div>
          <div style={styles.floatBadge2}>🚚 Free Delivery</div>
          <div style={styles.floatBadge3}>⭐ 4.9 Rating</div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Shop by Category</h2>
          <a href="#" style={styles.viewAll}>View All →</a>
        </div>
        <div style={styles.categoryGrid}>
          {categories.map((cat) => (
            <div key={cat.name} style={{ ...styles.categoryCard, background: cat.bg }}>
              <span style={styles.categoryIcon}>{cat.icon}</span>
              <h3 style={styles.categoryName}>{cat.name}</h3>
              <p style={styles.categoryCount}>{cat.count}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section style={styles.promoBanner}>
        <div style={styles.promoContent}>
          <span style={styles.promoBadge}>LIMITED TIME</span>
          <h2 style={styles.promoTitle}>Get 30% OFF Your First Order!</h2>
          <p style={styles.promoText}>Use code <strong>FRESH30</strong> at checkout. Valid for new customers only.</p>
          <button style={styles.promoBtn}>Claim Offer 🎁</button>
        </div>
        <div style={styles.promoEmoji}>🎉</div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Featured Products</h2>
          <a href="#" style={styles.viewAll}>View All →</a>
        </div>
        <div style={styles.productGrid}>
          {featured.map((product) => (
            <div key={product.name} style={styles.productCard}>
              <span style={styles.productTag}>{product.tag}</span>
              <div style={styles.productImg}>{product.img}</div>
              <div style={styles.productInfo}>
                <p style={styles.productName}>{product.name}</p>
                <div style={styles.productRating}>
                  {"⭐".repeat(Math.floor(product.rating))} <span style={styles.ratingNum}>{product.rating}</span>
                </div>
                <div style={styles.productPricing}>
                  <span style={styles.productPrice}>{product.price}</span>
                  <span style={styles.originalPrice}>{product.originalPrice}</span>
                </div>
                <button
                  style={{
                    ...styles.addBtn,
                    ...(added === product.name ? styles.addedBtn : {}),
                  }}
                  onClick={() => addToCart(product.name)}
                >
                  {added === product.name ? "✓ Added!" : "+ Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section style={styles.whyUs}>
        <h2 style={{ ...styles.sectionTitle, textAlign: "center", marginBottom: "40px" }}>Why Choose FreshMart?</h2>
        <div style={styles.featuresGrid}>
          {[
            { icon: "🚚", title: "Fast Delivery", desc: "Get your groceries in under 2 hours, right at your doorstep." },
            { icon: "🌱", title: "100% Organic", desc: "We source directly from certified organic farms near you." },
            { icon: "💰", title: "Best Prices", desc: "Unbeatable deals and weekly offers that save you more." },
            { icon: "🔄", title: "Easy Returns", desc: "Not satisfied? Return within 24 hours, no questions asked." },
          ].map((f) => (
            <div key={f.title} style={styles.featureCard}>
              <span style={styles.featureIcon}>{f.icon}</span>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

const styles = {
  page: { fontFamily: "'Poppins', sans-serif", background: "#fafafa" },

  // HERO
  hero: {
    background: "linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 50%, #fff9c4 100%)",
    minHeight: "520px",
    display: "flex",
    alignItems: "center",
    padding: "60px 24px",
    maxWidth: "1200px",
    margin: "0 auto",
    gap: "40px",
    flexWrap: "wrap",
  },
  heroContent: { flex: "1 1 400px" },
  heroBadge: {
    background: "#c8e6c9",
    color: "#2e7d32",
    padding: "6px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: "600",
    display: "inline-block",
    marginBottom: "18px",
  },
  heroTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(36px, 5vw, 58px)",
    fontWeight: "700",
    color: "#1b5e20",
    lineHeight: "1.2",
    margin: "0 0 18px",
  },
  heroAccent: { color: "#66bb6a" },
  heroSubtitle: { color: "#555", fontSize: "16px", lineHeight: "1.7", margin: "0 0 28px", maxWidth: "460px" },
  heroActions: { display: "flex", gap: "14px", flexWrap: "wrap", marginBottom: "36px" },
  heroPrimary: {
    background: "linear-gradient(135deg, #2e7d32, #66bb6a)",
    color: "#fff",
    border: "none",
    borderRadius: "30px",
    padding: "14px 32px",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 4px 20px rgba(46,125,50,0.3)",
  },
  heroSecondary: {
    background: "#fff",
    color: "#2e7d32",
    border: "2px solid #a5d6a7",
    borderRadius: "30px",
    padding: "14px 28px",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
  },
  heroStats: { display: "flex", gap: "32px", flexWrap: "wrap" },
  stat: { display: "flex", flexDirection: "column" },
  statVal: { fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: "700", color: "#2e7d32" },
  statLabel: { fontSize: "12px", color: "#777", fontWeight: "500" },

  heroVisual: {
    flex: "0 0 auto",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    width: "320px",
    height: "320px",
  },
  heroEmoji: {
    fontSize: "140px",
    filter: "drop-shadow(0 12px 30px rgba(46,125,50,0.2))",
    animation: "float 3s ease-in-out infinite",
  },
  floatBadge1: {
    position: "absolute", top: "20px", right: "10px",
    background: "#fff", borderRadius: "12px", padding: "8px 14px",
    fontSize: "13px", fontWeight: "600", color: "#2e7d32",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
  },
  floatBadge2: {
    position: "absolute", bottom: "40px", left: "0px",
    background: "#fff", borderRadius: "12px", padding: "8px 14px",
    fontSize: "13px", fontWeight: "600", color: "#1565c0",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
  },
  floatBadge3: {
    position: "absolute", bottom: "0px", right: "20px",
    background: "#fff8e1", borderRadius: "12px", padding: "8px 14px",
    fontSize: "13px", fontWeight: "600", color: "#f57f17",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
  },

  // SECTIONS
  section: { maxWidth: "1200px", margin: "0 auto", padding: "60px 24px" },
  sectionHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" },
  sectionTitle: { fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: "700", color: "#1b5e20", margin: 0 },
  viewAll: { color: "#2e7d32", textDecoration: "none", fontWeight: "600", fontSize: "14px" },

  // CATEGORIES
  categoryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
    gap: "20px",
  },
  categoryCard: {
    borderRadius: "20px",
    padding: "28px 20px",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.2s",
    border: "1px solid rgba(0,0,0,0.04)",
  },
  categoryIcon: { fontSize: "40px", display: "block", marginBottom: "10px" },
  categoryName: { fontWeight: "700", fontSize: "15px", color: "#333", margin: "0 0 4px" },
  categoryCount: { color: "#888", fontSize: "12px", margin: 0 },

  // PROMO
  promoBanner: {
    background: "linear-gradient(135deg, #1b5e20, #2e7d32)",
    margin: "0 24px",
    borderRadius: "24px",
    padding: "48px 48px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px",
    maxWidth: "1152px",
    marginLeft: "auto",
    marginRight: "auto",
  },
  promoContent: {},
  promoBadge: {
    background: "#a5d6a7",
    color: "#1b5e20",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "700",
    display: "inline-block",
    marginBottom: "12px",
    letterSpacing: "1px",
  },
  promoTitle: { fontFamily: "'Playfair Display', serif", fontSize: "32px", color: "#fff", margin: "0 0 10px" },
  promoText: { color: "#c8e6c9", fontSize: "15px", margin: "0 0 24px" },
  promoBtn: {
    background: "#fff",
    color: "#2e7d32",
    border: "none",
    borderRadius: "30px",
    padding: "12px 28px",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer",
  },
  promoEmoji: { fontSize: "80px" },

  // PRODUCTS
  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "24px",
  },
  productCard: {
    background: "#fff",
    borderRadius: "20px",
    padding: "20px",
    position: "relative",
    boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
    border: "1px solid #f0f0f0",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  },
  productTag: {
    position: "absolute", top: "14px", left: "14px",
    background: "#e8f5e9", color: "#2e7d32",
    padding: "3px 10px", borderRadius: "20px",
    fontSize: "11px", fontWeight: "700",
  },
  productImg: { fontSize: "64px", textAlign: "center", padding: "20px 0 10px", display: "block" },
  productInfo: { display: "flex", flexDirection: "column", gap: "6px" },
  productName: { fontWeight: "600", fontSize: "14px", color: "#333", margin: 0 },
  productRating: { fontSize: "12px", color: "#f57f17" },
  ratingNum: { color: "#888", marginLeft: "4px" },
  productPricing: { display: "flex", alignItems: "center", gap: "8px" },
  productPrice: { fontWeight: "700", fontSize: "18px", color: "#2e7d32" },
  originalPrice: { fontSize: "13px", color: "#bbb", textDecoration: "line-through" },
  addBtn: {
    background: "linear-gradient(135deg, #2e7d32, #66bb6a)",
    color: "#fff",
    border: "none",
    borderRadius: "20px",
    padding: "9px 0",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
    marginTop: "4px",
    width: "100%",
    transition: "background 0.3s",
  },
  addedBtn: { background: "linear-gradient(135deg, #66bb6a, #a5d6a7)" },

  // WHY US
  whyUs: { background: "#fff", padding: "60px 24px" },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: "28px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  featureCard: {
    background: "#f9fbe7",
    borderRadius: "20px",
    padding: "32px 24px",
    textAlign: "center",
  },
  featureIcon: { fontSize: "44px", display: "block", marginBottom: "14px" },
  featureTitle: { fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1b5e20", margin: "0 0 8px" },
  featureDesc: { color: "#666", fontSize: "14px", lineHeight: "1.6", margin: 0 },
};

