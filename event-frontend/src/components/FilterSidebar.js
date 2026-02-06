export default function FilterSidebar({
  sales,
  setSales,
  rating,
  setRating,
  date,
  setDate
}) {
  return (
    <div style={{ width: 250, padding: 15, borderRight: "1px solid #ddd" }}>
      {/* SALES */}
      <h4>Sales</h4>
      {["none", "low", "medium", "high", "top"].map(s => (
        <div key={s}>
          <input
            type="checkbox"
            checked={sales.includes(s)}
            onChange={() =>
              setSales(prev =>
                prev.includes(s)
                  ? prev.filter(x => x !== s)
                  : [...prev, s]
              )
            }
          />
          <span style={{ marginLeft: 8 }}>
            {s === "none"
              ? "No Sales"
              : s.charAt(0).toUpperCase() + s.slice(1)}
          </span>
        </div>
      ))}

      <hr />

      {/* RATING */}
      <h4>Rating</h4>
      {[0, 1, 2, 3, 4].map(r => (
        <div key={r}>
          <input
            type="radio"
            checked={rating === r}
            onChange={() => setRating(r)}
          />
          <span style={{ marginLeft: 8 }}>
            {r === 0 ? "Show all" : `${r} star and higher`}
          </span>
        </div>
      ))}

      <hr />

      {/* DATE */}
      <h4>Date Added</h4>
      <div>
        <input
          type="radio"
          checked={date === "any"}
          onChange={() => setDate("any")}
        />
        <span style={{ marginLeft: 8 }}>Any date</span>
      </div>

      <div>
        <input
          type="radio"
          checked={date === "year"}
          onChange={() => setDate("year")}
        />
        <span style={{ marginLeft: 8 }}>In the last year</span>
      </div>
    </div>
  );
}