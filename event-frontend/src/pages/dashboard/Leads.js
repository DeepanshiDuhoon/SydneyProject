import { useEffect, useState } from "react";

export default function Leads() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [search, setSearch] = useState("");

  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem("leads");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "Rahul Sharma", email: "rahul@gmail.com", status: "New" },
          { id: 2, name: "Anjali Verma", email: "anjali@gmail.com", status: "New" },
          { id: 3, name: "Amit Singh", email: "amit@gmail.com", status: "New" },
        ];
  });

  useEffect(() => {
    localStorage.setItem("leads", JSON.stringify(leads));
  }, [leads]);

  const addLead = () => {
    if (!name || !email) return;

    setLeads([
      { id: Date.now(), name, email, status: "New" },
      ...leads,
    ]);

    setName("");
    setEmail("");
  };

  const deleteLead = (id) => {
    setLeads(leads.filter((l) => l.id !== id));
  };

  const filteredLeads = leads.filter(
    (l) =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={page}>
      {/* ADD LEAD CARD */}
      <div style={card}>
        <h2 style={title}>Add Lead</h2>

        <div style={formRow}>
          <input
            style={input}
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            style={input}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button style={addBtn} onClick={addLead}>
            Add Lead
          </button>
        </div>
      </div>

      {/* LEADS TABLE */}
      <div style={card}>
        <div style={tableHeader}>
          <h3 style={{ margin: 0 }}>Leads</h3>
          <input
            style={searchInput}
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <table style={table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th align="right">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeads.map((lead) => (
              <tr key={lead.id}>
                <td>{lead.name}</td>
                <td>{lead.email}</td>
                <td>
                  <span style={status}>{lead.status}</span>
                </td>
                <td align="right">
                  <button
                    style={deleteBtn}
                    onClick={() => deleteLead(lead.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredLeads.length === 0 && (
              <tr>
                <td colSpan="4" style={empty}>
                  No leads found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  padding: 24,
  background: "#f9fafb",
  minHeight: "100vh",
};

const card = {
  background: "#ffffff",
  borderRadius: 12,
  padding: 20,
  marginBottom: 24,
  boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
};

const title = {
  marginBottom: 14,
};

const formRow = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
};

const input = {
  flex: 1,
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  fontSize: 14,
};

const addBtn = {
  padding: "10px 16px",
  background: "#10b981",
  color: "#ffffff",
  border: "none",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
};

const tableHeader = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 12,
};

const searchInput = {
  padding: "8px 10px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
};

const status = {
  background: "#fff7ed",
  color: "#f97316",
  padding: "4px 10px",
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 600,
};

const deleteBtn = {
  background: "#ef4444",
  color: "#ffffff",
  border: "none",
  padding: "6px 12px",
  borderRadius: 6,
  cursor: "pointer",
};

const empty = {
  textAlign: "center",
  padding: 20,
  color: "#6b7280",
};