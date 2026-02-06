import { useEvents } from "../../context/EventContext";

export default function Events() {
  const { events } = useEvents();

  return (
    <div
      style={{
        padding: 20,
        background: "#f8fafc",
        minHeight: "100vh",
        boxSizing: "border-box"
      }}
    >
      <h2>Events</h2>

      {events.length === 0 ? (
        <div
          style={{
            background: "white",
            padding: 20,
            borderRadius: 8,
            marginTop: 15
          }}
        >
          <p>No events yet. Buy from Marketplace.</p>
        </div>
      ) : (
        <div
          style={{
            background: "white",
            padding: 15,
            borderRadius: 8,
            marginTop: 15
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse"
            }}
          >
            <thead>
              <tr>
                <th align="left">Event</th>
                <th align="left">Price</th>
                <th align="left">Status</th>
              </tr>
            </thead>

            <tbody>
              {events.map(e => (
                <tr key={e.id}>
                  <td style={td}>{e.title}</td>
                  <td style={td}>
                    {e.price === 0 ? "FREE" : `$${e.price}`}
                  </td>
                  <td style={td}>
                    <span style={status}>Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* styles */
const td = {
  padding: "10px 6px",
  borderBottom: "1px solid #e5e7eb"
};

const status = {
  padding: "4px 10px",
  background: "#dcfce7",
  color: "#166534",
  borderRadius: 12,
  fontSize: 12
};