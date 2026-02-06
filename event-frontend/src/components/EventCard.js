import { useState } from "react";
import StatusBadge from "./StatusBadge";

export default function EventCard({ event }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  const submit = async () => {
    await fetch("http://localhost:5000/api/events/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        consent,
        eventId: event._id
      })
    });
    window.location.href = event.originalUrl;
  };

  return (
    <div style={{ border: "1px solid #ddd", margin: 10, padding: 10 }}>
      <h3>
  {event.title}
  <StatusBadge status={event.status} />
</h3>
      <p>{event.venueName}</p>
      <p>{event.description}</p>
      <p>Source: {event.source}</p>

      <input
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <br />
      <label>
        <input
          type="checkbox"
          checked={consent}
          onChange={e => setConsent(e.target.checked)}
        /> I agree
      </label>

      <br />
      <button onClick={submit}>GET TICKETS</button>
    </div>
  );
}