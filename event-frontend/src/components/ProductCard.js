import StarRating from "./StarRating";

export default function ProductCard({ product, onPreview }) {
  return (
    <div
      style={{
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        background: "white",
        overflow: "hidden",
        boxShadow: "0 4px 10px rgba(0,0,0,0.06)"
      }}
    >
      {/* IMAGE + TITLE BAR */}
      <div style={{ position: "relative" }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: "100%",
            height: 160,
            objectFit: "cover"
          }}
        />

        {/* TITLE OVERLAY */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "6px 10px",
            background: "rgba(0,0,0,0.6)",
            color: "white",
            fontSize: 14,
            fontWeight: 500
          }}
        >
          {product.title}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: 12 }}>
        <StarRating rating={product.rating} />

        <p
          style={{
            fontWeight: "bold",
            margin: "6px 0",
            color: "#111827"
          }}
        >
          {product.price === 0 ? "FREE" : `$${product.price}`}
        </p>

        <button
          onClick={onPreview}
          style={{
            width: "100%",
            padding: "8px",
            background: "#1abc9c",
            color: "white",
            border: "none",
            borderRadius: 6,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500
          }}
          onMouseOver={e =>
            (e.target.style.background = "#16a085")
          }
          onMouseOut={e =>
            (e.target.style.background = "#1abc9c")
          }
        >
          Live Preview
        </button>
      </div>
    </div>
  );
}