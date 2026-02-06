// src/components/EventTable.js
export default function EventTable({ events, onSelect }) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse"
      }}
    >
      <thead>
        <tr>
          <th>Title</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {events.map(event => (
          <tr
            key={event._id}
            onClick={() => onSelect(event)}   // ✅ THIS LINE
            style={{
              cursor: "pointer",            // ✅ visual feedback
              borderBottom: "1px solid #ddd"
            }}
          >
            <td>{event.title}</td>
            <td>{new Date(event.dateTime).toLocaleDateString()}</td>
            <td>{event.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}