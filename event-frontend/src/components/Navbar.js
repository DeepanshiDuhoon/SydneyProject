import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={navbar}>
      <div style={navbarInner}>
        <strong>Event Admin</strong>
        <Link to="/" style={link}>Home</Link>
        <Link to="/dashboard" style={link}>Dashboard</Link>
      </div>
    </div>
  );
}

/* ===== styles ===== */

const navbar = {
  position: "fixed",
  top: 0,
  left: 0,          // 🔥 full width start
  right: 0,         // 🔥 full width end
  height: 50,
  background: "#0f172a",
  color: "white",
  zIndex: 1000
};

const navbarInner = {
  height: "100%",
  display: "flex",
  alignItems: "center",
  gap: 20,
  paddingLeft: 240,   // 🔥 sidebar (220) + gap
  paddingRight: 20,
  boxSizing: "border-box"
};

const link = {
  color: "white",
  textDecoration: "none",
  fontSize: 14
};