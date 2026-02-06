export default function StarRating({ rating }) {
  return (
    <div style={{ color: "#f4c150", fontSize: 16 }}>
      {[1, 2, 3, 4, 5].map(num => (
        <span key={num}>
          {num <= rating ? "★" : "☆"}
        </span>
      ))}
    </div>
  );
}