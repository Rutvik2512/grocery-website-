const team = [
  { name: "Sarah Johnson", role: "Founder & CEO", emoji: "👩‍💼", bio: "10+ years in sustainable agriculture and food supply chains." },
  { name: "Raj Patel", role: "Head of Operations", emoji: "👨‍💻", bio: "Built logistics systems for top e-commerce brands worldwide." },
  { name: "Emily Chen", role: "Quality Director", emoji: "👩‍🔬", bio: "Certified nutritionist ensuring every product meets our standards." },
  { name: "Mark Davis", role: "Farm Partnerships", emoji: "👨‍🌾", bio: "Connects us to 200+ local farms across the country." },
];

const milestones = [
  { year: "2018", event: "FreshMart Founded", desc: "Started with just 50 products and 5 local farm partners." },
  { year: "2019", event: "First 10K Customers", desc: "Word spread — our organic quality earned loyal fans fast." },
  { year: "2021", event: "Expanded Nationwide", desc: "Delivery network grew to cover 30+ major cities." },
  { year: "2023", event: "2,000+ Products", desc: "Now offering everything from fresh produce to artisan goods." },
  { year: "2026", event: "50K Happy Customers", desc: "Trusted by families across the country every day." },
];

export default function About() {
  return (
    <div style={styles.page}>

      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>Our Story</h1>
        <p style={styles.heroSub}>
          We believe everyone deserves access to fresh, healthy, affordable groceries. FreshMart was born from that belief.
        </p>
      </section>

      {/* MISSION */}
      <section style={styles.missionSection}>
        <div style={styles.missionGrid}>
          <div>
            <span style={styles.label}>OUR MISSION</span>
            <h2 style={styles.sectionTitle}>Fresh Food, <br />For Everyone</h2>
            <p style={styles.body}>
              FreshMart was founded in 2018 with a simple idea: bridge the gap between local farms and urban households. We were tired of seeing perfectly good produce go to waste at farms while city residents struggled to find quality ingredients at fair prices.
            </p>
            <p style={styles.body}>
              Today, we work with over 200 certified organic farms, ensuring that from harvest to delivery, your groceries retain their freshness, nutrients, and natural goodness — all while supporting local farming communities.
            </p>
            <div style={styles.missionStats}>
              {[["200+", "Farm Partners"], ["50K+", "Customers"], ["2000+", "Products"], ["4.9⭐", "Avg Rating"]].map(([v, l]) => (
                <div key={l} style={styles.mStat}>
                  <span style={styles.mStatVal}>{v}</span>
                  <span style={styles.mStatLabel}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={styles.missionVisual}>
            <div style={styles.bigEmoji}>🌾</div>
            <div style={styles.missionBadge1}>🌱 Farm to Table</div>
            <div style={styles.missionBadge2}>♻️ Eco-Friendly</div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section style={styles.valuesSection}>
        <h2 style={{ ...styles.sectionTitle, textAlign: "center", marginBottom: "40px" }}>What We Stand For</h2>
        <div style={styles.valuesGrid}>
          {[
            { icon: "🌱", title: "Sustainability", desc: "Every decision we make considers its environmental impact. From biodegradable packaging to carbon-neutral delivery routes." },
            { icon: "🤝", title: "Community First", desc: "We pay farmers fair prices and invest in local communities. When farmers thrive, everyone benefits." },
            { icon: "✅", title: "Quality Always", desc: "Our QC team inspects every batch. If it doesn't meet our standards, it doesn't reach your door." },
            { icon: "💚", title: "Transparency", desc: "Every product shows you exactly where it came from, who grew it, and when it was harvested." },
          ].map((v) => (
            <div key={v.title} style={styles.valueCard}>
              <span style={styles.valueIcon}>{v.icon}</span>
              <h3 style={styles.valueTitle}>{v.title}</h3>
              <p style={styles.valueDesc}>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE */}
      <section style={styles.timelineSection}>
        <h2 style={{ ...styles.sectionTitle, textAlign: "center", marginBottom: "50px" }}>Our Journey</h2>
        <div style={styles.timeline}>
          {milestones.map((m, i) => (
            <div key={m.year} style={{ ...styles.timelineItem, flexDirection: i % 2 === 0 ? "row" : "row-reverse" }}>
              <div style={styles.timelineContent}>
                <span style={styles.timelineYear}>{m.year}</span>
                <h3 style={styles.timelineEvent}>{m.event}</h3>
                <p style={styles.timelineDesc}>{m.desc}</p>
              </div>
              <div style={styles.timelineDot}></div>
              <div style={{ flex: 1 }}></div>
            </div>
          ))}
          <div style={styles.timelineLine}></div>
        </div>
      </section>

      {/* TEAM */}
      <section style={styles.teamSection}>
        <h2 style={{ ...styles.sectionTitle, textAlign: "center", marginBottom: "40px" }}>Meet the Team</h2>
        <div style={styles.teamGrid}>
          {team.map((member) => (
            <div key={member.name} style={styles.teamCard}>
              <div style={styles.teamEmoji}>{member.emoji}</div>
              <h3 style={styles.teamName}>{member.name}</h3>
              <p style={styles.teamRole}>{member.role}</p>
              <p style={styles.teamBio}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

const styles = {
  page: { fontFamily: "'Poppins', sans-serif", background: "#fafafa" },

  hero: {
    background: "linear-gradient(135deg, #1b5e20 0%, #2e7d32 100%)",
    padding: "80px 24px",
    textAlign: "center",
    color: "#fff",
  },
  heroTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(40px, 6vw, 64px)",
    fontWeight: "700",
    margin: "0 0 18px",
  },
  heroSub: {
    fontSize: "18px",
    color: "#c8e6c9",
    maxWidth: "600px",
    margin: "0 auto",
    lineHeight: "1.7",
  },

  missionSection: { maxWidth: "1200px", margin: "0 auto", padding: "80px 24px" },
  missionGrid: { display: "flex", gap: "60px", alignItems: "center", flexWrap: "wrap" },
  label: {
    fontSize: "12px", fontWeight: "700", letterSpacing: "2px",
    color: "#66bb6a", display: "block", marginBottom: "12px",
  },
  sectionTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(28px, 4vw, 40px)",
    fontWeight: "700",
    color: "#1b5e20",
    margin: "0 0 20px",
    lineHeight: "1.2",
  },
  body: { color: "#555", fontSize: "15px", lineHeight: "1.8", margin: "0 0 16px" },
  missionStats: { display: "flex", gap: "28px", marginTop: "32px", flexWrap: "wrap" },
  mStat: { display: "flex", flexDirection: "column" },
  mStatVal: { fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: "700", color: "#2e7d32" },
  mStatLabel: { fontSize: "12px", color: "#888", fontWeight: "500" },
  missionVisual: {
    flex: "0 0 auto",
    width: "280px",
    height: "280px",
    background: "linear-gradient(135deg, #e8f5e9, #f1f8e9)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  bigEmoji: { fontSize: "100px" },
  missionBadge1: {
    position: "absolute", top: "20px", right: "-10px",
    background: "#fff", borderRadius: "12px", padding: "8px 14px",
    fontSize: "13px", fontWeight: "600", color: "#2e7d32",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
  },
  missionBadge2: {
    position: "absolute", bottom: "20px", left: "-10px",
    background: "#fff", borderRadius: "12px", padding: "8px 14px",
    fontSize: "13px", fontWeight: "600", color: "#2e7d32",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
  },

  valuesSection: {
    background: "#fff",
    padding: "70px 24px",
  },
  valuesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
    gap: "28px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  valueCard: {
    background: "#f9fbe7",
    borderRadius: "20px",
    padding: "32px 24px",
    border: "1px solid #dcedc8",
  },
  valueIcon: { fontSize: "40px", display: "block", marginBottom: "14px" },
  valueTitle: { fontFamily: "'Playfair Display', serif", fontSize: "20px", color: "#1b5e20", margin: "0 0 10px" },
  valueDesc: { color: "#666", fontSize: "14px", lineHeight: "1.7", margin: 0 },

  timelineSection: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "70px 24px",
    position: "relative",
  },
  timeline: { position: "relative", display: "flex", flexDirection: "column", gap: "32px" },
  timelineLine: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: "3px",
    background: "#c8e6c9",
    transform: "translateX(-50%)",
    zIndex: 0,
  },
  timelineItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "24px",
    position: "relative",
    zIndex: 1,
  },
  timelineContent: {
    flex: 1,
    background: "#fff",
    borderRadius: "16px",
    padding: "20px 24px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
    border: "1px solid #f0f0f0",
  },
  timelineYear: {
    background: "#e8f5e9",
    color: "#2e7d32",
    padding: "3px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "700",
    display: "inline-block",
    marginBottom: "8px",
  },
  timelineEvent: { fontFamily: "'Playfair Display', serif", fontSize: "18px", color: "#1b5e20", margin: "0 0 6px" },
  timelineDesc: { color: "#666", fontSize: "14px", margin: 0 },
  timelineDot: {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#2e7d32",
    border: "3px solid #c8e6c9",
    flexShrink: 0,
    marginTop: "20px",
  },

  teamSection: { background: "#fff", padding: "70px 24px" },
  teamGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: "24px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  teamCard: {
    background: "#f9fbe7",
    borderRadius: "20px",
    padding: "32px 20px",
    textAlign: "center",
    border: "1px solid #dcedc8",
  },
  teamEmoji: {
    fontSize: "60px",
    background: "#e8f5e9",
    borderRadius: "50%",
    width: "90px",
    height: "90px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
  },
  teamName: { fontFamily: "'Playfair Display', serif", fontSize: "19px", color: "#1b5e20", margin: "0 0 4px" },
  teamRole: { color: "#66bb6a", fontSize: "13px", fontWeight: "600", margin: "0 0 10px" },
  teamBio: { color: "#666", fontSize: "13px", lineHeight: "1.6", margin: 0 },
};
