import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSubmitted(true);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const contactCards = [
    { icon: "📞", title: "Call Us", detail: "+1 (800) 123-4567", sub: "Mon–Sat, 8am – 8pm" },
    { icon: "📧", title: "Email Us", detail: "hello@freshmart.com", sub: "We reply within 24 hours" },
    { icon: "📍", title: "Visit Us", detail: "123 Green Market St", sub: "New York, NY 10001" },
    { icon: "💬", title: "Live Chat", detail: "Chat with our team", sub: "Available 24/7" },
  ];

  const faqs = [
    { q: "How do I track my order?", a: "After placing your order, you'll receive an SMS and email with a live tracking link. You can also track from your account dashboard." },
    { q: "What is your delivery time?", a: "We deliver within 2 hours for most areas. Rural locations may take 3–4 hours. Check your pincode on checkout for exact timing." },
    { q: "Can I return or exchange items?", a: "Yes! If you're not satisfied with the quality of any product, you can request a return or exchange within 24 hours of delivery." },
    { q: "Do you offer subscription plans?", a: "Yes, we offer weekly and monthly subscription boxes tailored to your household's needs with up to 20% savings." },
  ];

  return (
    <div style={styles.page}>

      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Get In Touch</h1>
        <p style={styles.heroSub}>We'd love to hear from you — our team is always here to help.</p>
      </section>

      {/* CONTACT CARDS */}
      <section style={styles.cardsSection}>
        <div style={styles.cardsGrid}>
          {contactCards.map((c) => (
            <div key={c.title} style={styles.card}>
              <span style={styles.cardIcon}>{c.icon}</span>
              <h3 style={styles.cardTitle}>{c.title}</h3>
              <p style={styles.cardDetail}>{c.detail}</p>
              <p style={styles.cardSub}>{c.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FORM + MAP */}
      <section style={styles.formSection}>
        <div style={styles.formGrid}>

          {/* Form */}
          <div style={styles.formBox}>
            {submitted ? (
              <div style={styles.successBox}>
                <div style={styles.successIcon}>✅</div>
                <h2 style={styles.successTitle}>Message Sent!</h2>
                <p style={styles.successText}>Thanks for reaching out, {form.name}! We'll get back to you at {form.email} within 24 hours.</p>
                <button style={styles.resetBtn} onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 style={styles.formTitle}>Send Us a Message</h2>
                <p style={styles.formSubtitle}>Fill out the form and our team will respond within 24 hours.</p>
                <div style={styles.formFields}>
                  <div style={styles.row}>
                    <Field label="Full Name *" error={errors.name}>
                      <input style={{ ...styles.input, ...(errors.name ? styles.inputError : {}) }} value={form.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="John Smith" />
                    </Field>
                    <Field label="Email Address *" error={errors.email}>
                      <input style={{ ...styles.input, ...(errors.email ? styles.inputError : {}) }} value={form.email} onChange={(e) => handleChange("email", e.target.value)} placeholder="john@example.com" />
                    </Field>
                  </div>
                  <div style={styles.row}>
                    <Field label="Phone Number">
                      <input style={styles.input} value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} placeholder="+1 (555) 000-0000" />
                    </Field>
                    <Field label="Subject">
                      <select style={styles.input} value={form.subject} onChange={(e) => handleChange("subject", e.target.value)}>
                        <option value="">Select a topic</option>
                        <option>Order Issue</option>
                        <option>Product Quality</option>
                        <option>Delivery Problem</option>
                        <option>Partnership</option>
                        <option>Other</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Your Message *" error={errors.message}>
                    <textarea
                      style={{ ...styles.input, ...styles.textarea, ...(errors.message ? styles.inputError : {}) }}
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Describe your query or feedback in detail..."
                    />
                  </Field>
                  <button style={styles.submitBtn} onClick={handleSubmit}>
                    Send Message →
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Info Panel */}
          <div style={styles.infoPanel}>
            <h3 style={styles.infoPanelTitle}>Store Hours</h3>
            <div style={styles.hoursGrid}>
              {[["Monday – Friday", "8:00 AM – 9:00 PM"], ["Saturday", "9:00 AM – 8:00 PM"], ["Sunday", "10:00 AM – 6:00 PM"]].map(([day, hrs]) => (
                <div key={day} style={styles.hoursRow}>
                  <span style={styles.hoursDay}>{day}</span>
                  <span style={styles.hoursTime}>{hrs}</span>
                </div>
              ))}
            </div>
            <div style={styles.divider}></div>
            <h3 style={styles.infoPanelTitle}>Follow Us</h3>
            <div style={styles.socials}>
              {["📘 Facebook", "📸 Instagram", "🐦 Twitter", "▶️ YouTube"].map((s) => (
                <button key={s} style={styles.socialBtn}>{s}</button>
              ))}
            </div>
            <div style={styles.divider}></div>
            <div style={styles.appPromo}>
              <span style={styles.appIcon}>📱</span>
              <div>
                <p style={styles.appTitle}>Download our App</p>
                <p style={styles.appSub}>Shop on the go — iOS & Android</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section style={styles.faqSection}>
        <h2 style={{ ...styles.sectionTitle, textAlign: "center", marginBottom: "40px" }}>Frequently Asked Questions</h2>
        <div style={styles.faqGrid}>
          {faqs.map((faq) => (
            <div key={faq.q} style={styles.faqCard}>
              <h3 style={styles.faqQ}>❓ {faq.q}</h3>
              <p style={styles.faqA}>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

function Field({ label, children, error }) {
  return (
    <div style={{ flex: 1 }}>
      <label style={styles.label}>{label}</label>
      {children}
      {error && <span style={styles.errorMsg}>{error}</span>}
    </div>
  );
}

const styles = {
  page: { fontFamily: "'Poppins', sans-serif", background: "#fafafa" },

  hero: {
    background: "linear-gradient(135deg, #1b5e20, #2e7d32)",
    padding: "80px 24px",
    textAlign: "center",
    color: "#fff",
  },
  heroTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(38px, 6vw, 60px)",
    fontWeight: "700",
    margin: "0 0 16px",
  },
  heroSub: { color: "#c8e6c9", fontSize: "17px", margin: 0 },

  cardsSection: { maxWidth: "1200px", margin: "0 auto", padding: "60px 24px 0" },
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#fff",
    borderRadius: "20px",
    padding: "28px 24px",
    textAlign: "center",
    boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
    border: "1px solid #f0f0f0",
  },
  cardIcon: { fontSize: "40px", display: "block", marginBottom: "12px" },
  cardTitle: { fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1b5e20", margin: "0 0 8px" },
  cardDetail: { fontWeight: "600", color: "#333", fontSize: "14px", margin: "0 0 4px" },
  cardSub: { color: "#888", fontSize: "12px", margin: 0 },

  formSection: { maxWidth: "1200px", margin: "0 auto", padding: "50px 24px" },
  formGrid: { display: "flex", gap: "40px", flexWrap: "wrap", alignItems: "flex-start" },
  formBox: {
    flex: "2 1 500px",
    background: "#fff",
    borderRadius: "24px",
    padding: "40px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
  },
  formTitle: { fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#1b5e20", margin: "0 0 8px" },
  formSubtitle: { color: "#888", fontSize: "14px", margin: "0 0 28px" },
  formFields: { display: "flex", flexDirection: "column", gap: "20px" },
  row: { display: "flex", gap: "16px", flexWrap: "wrap" },
  label: { fontSize: "13px", fontWeight: "600", color: "#555", display: "block", marginBottom: "6px" },
  input: {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "12px",
    border: "1.5px solid #e0e0e0",
    fontSize: "14px",
    fontFamily: "'Poppins', sans-serif",
    color: "#333",
    outline: "none",
    background: "#fafafa",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  inputError: { borderColor: "#e53935" },
  textarea: { minHeight: "130px", resize: "vertical" },
  errorMsg: { color: "#e53935", fontSize: "12px", marginTop: "4px", display: "block" },
  submitBtn: {
    background: "linear-gradient(135deg, #2e7d32, #66bb6a)",
    color: "#fff",
    border: "none",
    borderRadius: "30px",
    padding: "14px 36px",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    width: "100%",
    letterSpacing: "0.3px",
    boxShadow: "0 4px 20px rgba(46,125,50,0.3)",
  },
  successBox: { textAlign: "center", padding: "40px 0" },
  successIcon: { fontSize: "64px", marginBottom: "16px" },
  successTitle: { fontFamily: "'Playfair Display', serif", fontSize: "28px", color: "#2e7d32", margin: "0 0 12px" },
  successText: { color: "#666", fontSize: "15px", lineHeight: "1.6", margin: "0 0 24px" },
  resetBtn: {
    background: "none", border: "2px solid #2e7d32", borderRadius: "30px",
    color: "#2e7d32", padding: "10px 24px", fontWeight: "700",
    fontSize: "14px", cursor: "pointer",
  },

  infoPanel: {
    flex: "1 1 260px",
    background: "linear-gradient(160deg, #1b5e20, #2e7d32)",
    borderRadius: "24px",
    padding: "36px 28px",
    color: "#fff",
  },
  infoPanelTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "19px",
    color: "#a5d6a7",
    margin: "0 0 16px",
  },
  hoursGrid: { display: "flex", flexDirection: "column", gap: "10px" },
  hoursRow: { display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "4px" },
  hoursDay: { fontSize: "13px", color: "#c8e6c9" },
  hoursTime: { fontSize: "13px", fontWeight: "600", color: "#fff" },
  divider: { borderTop: "1px solid rgba(255,255,255,0.15)", margin: "24px 0" },
  socials: { display: "flex", flexWrap: "wrap", gap: "8px" },
  socialBtn: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: "20px",
    padding: "7px 14px",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
  },
  appPromo: {
    display: "flex", alignItems: "center", gap: "12px",
    background: "rgba(255,255,255,0.1)", borderRadius: "14px", padding: "14px 16px",
  },
  appIcon: { fontSize: "32px" },
  appTitle: { fontWeight: "700", fontSize: "14px", color: "#fff", margin: "0 0 2px" },
  appSub: { fontSize: "12px", color: "#c8e6c9", margin: 0 },

  faqSection: { background: "#fff", padding: "70px 24px" },
  sectionTitle: { fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: "700", color: "#1b5e20", margin: 0 },
  faqGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(460px, 1fr))",
    gap: "24px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  faqCard: {
    background: "#f9fbe7",
    borderRadius: "16px",
    padding: "24px 28px",
    border: "1px solid #dcedc8",
  },
  faqQ: { fontFamily: "'Playfair Display', serif", fontSize: "17px", color: "#1b5e20", margin: "0 0 10px" },
  faqA: { color: "#555", fontSize: "14px", lineHeight: "1.7", margin: 0 },
};
