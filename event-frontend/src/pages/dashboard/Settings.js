import { useState } from "react";

export default function Settings() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@example.com");
  const [theme, setTheme] = useState("light");
  const [saved, setSaved] = useState(false);

  const saveSettings = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div
      style={{
        padding: 20,
        background: "#f8fafc",
        minHeight: "100vh",
        boxSizing: "border-box"
      }}
    >
      <h2>Settings</h2>

      <div
        style={{
          background: "white",
          padding: 20,
          borderRadius: 8,
          maxWidth: 500
        }}
      >
        <label>Admin Name</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          style={input}
        />

        <label>Email</label>
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={input}
        />

        <label>Theme</label>
        <select
          value={theme}
          onChange={e => setTheme(e.target.value)}
          style={input}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>

        <button onClick={saveSettings} style={btn}>
          Save Settings
        </button>

        {saved && (
          <p style={{ color: "#16a34a", marginTop: 10 }}>
            Settings saved successfully
          </p>
        )}

        <hr style={{ margin: "20px 0" }} />

        <p>
          <strong>Preview:</strong>
          <br />
          {name} | {email} | Theme: {theme}
        </p>
      </div>
    </div>
  );
}

/* styles */
const input = {
  display: "block",
  width: "100%",
  padding: 8,
  marginBottom: 12,
  borderRadius: 6,
  border: "1px solid #d1d5db"
};

const btn = {
  padding: "8px 16px",
  background: "#1abc9c",
  color: "white",
  border: "none",
  borderRadius: 6,
  cursor: "pointer"
};