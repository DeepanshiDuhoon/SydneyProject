export default function EmailModal({ open, onClose, event }) {
  if (!open) return null;

  const submit = () => {
    onClose();
    window.open(event.originalUrl, "_blank");
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>{event.title}</h3>

        <input placeholder="Enter email" />
        <label>
          <input type="checkbox" /> I agree to receive updates
        </label>

        <button onClick={submit}>Continue</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modal = {
  background: "white",
  padding: 20,
  borderRadius: 10,
  width: 300
};