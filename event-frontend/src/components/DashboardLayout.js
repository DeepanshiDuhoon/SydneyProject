export default function DashboardLayout({ children }) {
  return (
    <div
      style={{
        marginLeft: 220,        // sidebar width
        height: "100vh",
        overflowY: "auto",
        padding: 20,
        background: "#f8fafc",
        boxSizing: "border-box"
      }}
    >
      {children}
    </div>
  );
}