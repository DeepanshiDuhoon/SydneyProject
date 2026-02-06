export default function Sidebar({ active, setActive }) {
  return (
    <div style={sidebar}>
      <Menu label="Events" value="events" active={active} setActive={setActive} />
      <Menu label="Marketplace" value="marketplace" active={active} setActive={setActive} />
      <Menu label="Leads" value="leads" active={active} setActive={setActive} />
      <Menu label="Settings" value="settings" active={active} setActive={setActive} />
    </div>
  );
}

function Menu({ label, value, active, setActive }) {
  const isActive = active === value;

  return (
    <div
      onClick={() => setActive(value)}
      style={{
        padding: "10px 14px",
        borderRadius: 6,
        cursor: "pointer",
        marginBottom: 6,
        background: isActive ? "#1abc9c" : "transparent",
        color: isActive ? "#020617" : "#e5e7eb"
      }}
    >
      {label}
    </div>
  );
}

const sidebar = {
  width: 220,
  height: "100vh",
  position: "fixed",
  top: 0,
  left: 0,
  background: "#020617",
  padding: 12,
  boxSizing: "border-box"
};