import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section style={hero}>
        <div style={heroContent}>
          <h1 style={heroTitle}>
            Event Admin Dashboard
          </h1>
          <p style={heroText}>
            Manage events, leads, and premium dashboards from one powerful admin panel.
          </p>

          <div style={{ marginTop: 20 }}>
            <Link to="/dashboard" style={primaryBtn}>
              Go to Dashboard
            </Link>

            <Link to="/dashboard" style={secondaryBtn}>
              Explore Marketplace
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={section}>
        <h2 style={sectionTitle}>What You Can Do</h2>

        <div style={grid}>
          <Card
            title="Event Management"
            text="All purchased dashboards appear as events you can manage easily."
          />
          <Card
            title="Marketplace"
            text="Browse free and premium event admin dashboards with live preview."
          />
          <Card
            title="Leads Tracking"
            text="Add, search, update and manage leads in one place."
          />
          <Card
            title="Admin Settings"
            text="Control admin preferences and basic configuration."
          />
        </div>
      </section>

      {/* CTA */}
      <section style={cta}>
        <h2>Ready to manage your events?</h2>
        <Link to="/dashboard" style={primaryBtn}>
          Open Dashboard
        </Link>
      </section>
    </div>
  );
}

/* SMALL COMPONENT */
function Card({ title, text }) {
  return (
    <div style={card}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

/* STYLES */
const hero = {
  height: "70vh",
  background: "linear-gradient(135deg, #020617, #0f172a)",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};

const heroContent = {
  textAlign: "center",
  maxWidth: 700
};

const heroTitle = {
  fontSize: 42,
  marginBottom: 15
};

const heroText = {
  fontSize: 18,
  opacity: 0.9
};

const primaryBtn = {
  display: "inline-block",
  padding: "12px 22px",
  background: "#1abc9c",
  color: "white",
  textDecoration: "none",
  borderRadius: 6,
  marginRight: 10
};

const secondaryBtn = {
  display: "inline-block",
  padding: "12px 22px",
  border: "1px solid #1abc9c",
  color: "#1abc9c",
  textDecoration: "none",
  borderRadius: 6
};

const section = {
  padding: "60px 40px",
  background: "#f8fafc"
};

const sectionTitle = {
  textAlign: "center",
  marginBottom: 40
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 20
};

const card = {
  background: "white",
  padding: 20,
  borderRadius: 8,
  textAlign: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
};

const cta = {
  padding: 50,
  background: "#0f172a",
  color: "white",
  textAlign: "center"
};