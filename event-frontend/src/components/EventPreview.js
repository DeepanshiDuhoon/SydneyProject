// src/components/EventPreview.js
export default function EventPreview({ event, onImport }) {
  if (!event) {
    return <p>Select an event from table</p>; // 👈 pehle ye dikhega
  }

  return (
    <div>
      <h4>{event.title}</h4>
      <p>{event.description}</p>
      <p><b>Venue:</b> {event.venueName}</p>
      <p><b>Status:</b> {event.status}</p>

      <button onClick={() => onImport(event._id)}>
        Import Event
      </button>
    </div>
  );
}