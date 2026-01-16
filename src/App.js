function App() {
  return (
    <div style={styles.page}>
      <Hero />
      <VisionMission />
      <WhyStudyAbroad />
      <ServicesPreview />
      <Objectives />
      <Process />
      <UniversitiesAndFairs />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}

/* ================= HERO ================= */

function Hero() {
  return (
    <section style={styles.hero}>
      <div style={styles.left}>
        <h1 style={styles.title}>
          MR International <br />
          <span style={styles.highlight}>Education Centre</span>
        </h1>

        <p style={styles.subtitle}>
          One-Stop Solution for your Higher Education Aspirations.  
          We guide students towards global education with integrity,
          confidence, and excellence.
        </p>

        <div style={styles.buttonGroup}>
          <button style={styles.primaryBtn}>Get Free Counseling</button>
          <button style={styles.secondaryBtn}>Explore Programs</button>
        </div>
      </div>

      <div style={styles.right}>
        <div style={styles.imageBox}>
          <span style={styles.imageText}>
            Global Education <br /> Starts Here
          </span>
        </div>
      </div>
    </section>
  );
}

/* ================= VISION & MISSION ================= */

function VisionMission() {
  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>Our Vision & Mission</h2>

      <div style={styles.cardGrid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Our Vision</h3>
          <p style={styles.cardText}>
            To build global academic partnerships and empower students to
            become independent, confident, adaptable, and ethical global
            citizens through international education.
          </p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Our Mission</h3>
          <p style={styles.cardText}>
            To provide world-class counseling, university connections,
            and end-to-end guidance that transforms study-abroad aspirations
            into successful global careers.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ================= WHY STUDY ABROAD ================= */

function WhyStudyAbroad() {
  return (
    <section style={styles.altSection}>
      <h2 style={styles.sectionTitle}>Why Study Abroad?</h2>

      <p style={styles.centerText}>
        “The world is a book, and those who do not travel read only one page.”
      </p>

      <div style={styles.pointsGrid}>
        {[
          "International exposure & global mindset",
          "High-quality education & research facilities",
          "Better employability & career growth",
          "Cultural diversity and global networking",
          "Personal independence & leadership skills",
          "Access to global innovation & technology"
        ].map((item, i) => (
          <div key={i} style={styles.pointBox}>{item}</div>
        ))}
      </div>
    </section>
  );
}

/* ================= SERVICES ================= */

function ServicesPreview() {
  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>Our Exclusive Services</h2>

      <div style={styles.servicesGrid}>
        {[
          "IELTS / GRE / TOEFL Coaching",
          "Course, Country & University Selection",
          "Application & Admission Assistance",
          "SOP, LOR & Resume Writing",
          "Visa Interview Preparation",
          "Bank Loan, Forex & Visa Support"
        ].map((service, i) => (
          <div key={i} style={styles.serviceCard}>{service}</div>
        ))}
      </div>
    </section>
  );
}

/* ================= OBJECTIVES ================= */

function Objectives() {
  return (
    <section style={styles.altSection}>
      <h2 style={styles.sectionTitle}>Our Objectives</h2>

      <div style={styles.pointsGrid}>
        {[
          "Academic collaborations with global universities",
          "Twinning & dual-degree programs",
          "International master’s programs",
          "Research & development initiatives",
          "Internships & community development",
          "Student exchange & certification programs"
        ].map((obj, i) => (
          <div key={i} style={styles.pointBox}>{obj}</div>
        ))}
      </div>
    </section>
  );
}

/* ================= PROCESS ================= */

function Process() {
  return (
    <section style={styles.section}>
      <h2 style={styles.sectionTitle}>End-to-End Student Handholding</h2>

      <div style={styles.cardGrid}>
        {[
          "Career Counseling & Profiling",
          "University & Course Shortlisting",
          "Application & Documentation",
          "Visa Interview Training",
          "Pre-Departure Guidance",
          "Post-Landing Support"
        ].map((step, i) => (
          <div key={i} style={styles.card}>
            <strong>Step {i + 1}</strong>
            <p style={styles.cardText}>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================= UNIVERSITIES & FAIRS ================= */

function UniversitiesAndFairs() {
  return (
    <section style={styles.altSection}>
      <h2 style={styles.sectionTitle}>Global University Engagements</h2>

      <p style={styles.centerText}>
        MRIEC regularly hosts international university delegates and
        organizes global education fairs to provide spot admissions.
      </p>

      <div style={styles.pointsGrid}>
        {[
          "London Metropolitan University",
          "New Mexico State University",
          "University of Dayton",
          "Northeastern University (London)",
          "Adelphi University",
          "Anderson University"
        ].map((uni, i) => (
          <div key={i} style={styles.pointBox}>{uni}</div>
        ))}
      </div>
    </section>
  );
}

/* ================= STATS ================= */

function Stats() {
  return (
    <section style={styles.statsSection}>
      {[
        { label: "Students Guided", value: "1000+" },
        { label: "Partner Universities", value: "50+" },
        { label: "Countries Covered", value: "15+" },
        { label: "Visa Success Rate", value: "98%" }
      ].map((stat, i) => (
        <div key={i} style={styles.statBox}>
          <h3 style={styles.statValue}>{stat.value}</h3>
          <p>{stat.label}</p>
        </div>
      ))}
    </section>
  );
}

/* ================= CTA ================= */

function CTA() {
  return (
    <section style={styles.cta}>
      <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Start Your Global Education Journey Today
      </h2>
      <button style={styles.primaryBtn}>Book Free Consultation</button>
    </section>
  );
}

/* ================= FOOTER ================= */

function Footer() {
  return (
    <footer style={styles.footer}>
      © 2026 MR International Education Centre | All Rights Reserved
    </footer>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: { fontFamily: "Inter, Arial, sans-serif", background: "#f8fafc" },

  hero: {
    minHeight: "100vh",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "60px 40px",
    display: "flex",
    gap: "60px",
    alignItems: "center"
  },

  left: { flex: 1 },
  right: { flex: 1, display: "flex", justifyContent: "center" },

  title: { fontSize: "48px", fontWeight: "800", lineHeight: "1.2" },
  highlight: { background: "#e2e8f0", padding: "0 8px", borderRadius: "6px" },

  subtitle: {
    fontSize: "18px",
    color: "#475569",
    maxWidth: "520px",
    marginBottom: "30px"
  },

  buttonGroup: { display: "flex", gap: "16px" },

  primaryBtn: {
    background: "#020617",
    color: "#fff",
    border: "none",
    padding: "14px 28px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },

  secondaryBtn: {
    border: "2px solid #020617",
    padding: "12px 26px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600"
  },

  imageBox: {
    width: "320px",
    height: "320px",
    background: "#020617",
    borderRadius: "24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },

  imageText: { color: "#fff", textAlign: "center", fontSize: "20px" },

  section: { maxWidth: "1100px", margin: "0 auto", padding: "80px 40px" },
  altSection: { background: "#eef2f7", padding: "80px 40px" },

  sectionTitle: {
    fontSize: "32px",
    textAlign: "center",
    marginBottom: "40px"
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "30px"
  },

  card: { background: "#fff", padding: "30px", borderRadius: "16px" },

  cardTitle: { fontSize: "20px", marginBottom: "12px" },
  cardText: { color: "#475569" },

  centerText: {
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: "40px",
    color: "#475569"
  },

  pointsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px"
  },

  pointBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    textAlign: "center"
  },

  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px"
  },

  serviceCard: {
    background: "#020617",
    color: "#fff",
    padding: "24px",
    borderRadius: "14px",
    textAlign: "center"
  },

  statsSection: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    padding: "80px 40px",
    background: "#020617",
    color: "#fff",
    textAlign: "center"
  },

  statBox: {},
  statValue: { fontSize: "36px", fontWeight: "800" },

  cta: {
    padding: "100px 40px",
    textAlign: "center",
    background: "#e2e8f0"
  },

  footer: {
    textAlign: "center",
    padding: "20px",
    background: "#020617",
    color: "#fff"
  }
};

export default App;
