import "./StatusBadge.css";

function StatusBadge({ status, date, message }) {
  return (
    <div className="status-card">
      <h3 className={`status ${status.toLowerCase()}`}>{status}</h3>
      <p className="date">{date}</p>
      <p className="message">{message}</p>
    </div>
  );
}

export default StatusBadge;