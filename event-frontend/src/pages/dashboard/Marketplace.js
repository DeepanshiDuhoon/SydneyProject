import { useState } from "react";
import productsData from "../../data/products";
import ProductCard from "../../components/ProductCard";

export default function Marketplace({ onSelect }) {
  const [price, setPrice] = useState([0, 60]);
  const [rating, setRating] = useState(0);
  const [sales, setSales] = useState("all");
  const [search, setSearch] = useState("");

  const filteredProducts = productsData.filter((p) => {
    if (p.price < price[0] || p.price > price[1]) return false;
    if (p.rating < rating) return false;
    if (sales === "low" && p.sales > 20) return false;
    if (sales === "medium" && (p.sales < 20 || p.sales > 60)) return false;
    if (sales === "high" && p.sales < 60) return false;
    if (!p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={page}>
      <div style={layout}>
        {/* FILTER */}
        <aside style={filter}>
          <h3 style={filterTitle}>Filters</h3>

          <label style={label}>Search</label>
          <input
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={input}
          />

          <label style={label}>Price Range</label>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="number"
              value={price[0]}
              onChange={(e) => setPrice([+e.target.value, price[1]])}
              style={input}
            />
            <input
              type="number"
              value={price[1]}
              onChange={(e) => setPrice([price[0], +e.target.value])}
              style={input}
            />
          </div>

          <label style={label}>Rating</label>
          {[0, 1, 2, 3, 4].map((r) => (
            <label key={r} style={option}>
              <input
                type="radio"
                checked={rating === r}
                onChange={() => setRating(r)}
              />
              {r === 0 ? " Show all" : ` ${r}★ & up`}
            </label>
          ))}

          <label style={label}>Sales</label>
          {["all", "low", "medium", "high"].map((s) => (
            <label key={s} style={option}>
              <input
                type="radio"
                checked={sales === s}
                onChange={() => setSales(s)}
              />
              {" " + s}
            </label>
          ))}
        </aside>

        {/* PRODUCTS */}
        <main>
          <div style={header}>
            <h2 style={{ margin: 0 }}>Marketplace</h2>

            {/* ✅ EXACT FIX HERE */}
            <span style={count}>
              Showing {filteredProducts.length} of {productsData.length} items
            </span>
          </div>

          <div style={grid}>
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onPreview={() => onSelect(p)}
              />
            ))}

            {filteredProducts.length === 0 && (
              <div style={empty}>No products found</div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  marginLeft: 220,
  paddingTop: 80,
  paddingBottom: 32,
  display: "flex",
  justifyContent: "center",
  background: "#f8fafc",
  minHeight: "100vh",
};

const layout = {
  width: "100%",
  maxWidth: 1400,
  paddingLeft: 24,
  paddingRight: 24,
  display: "grid",
  gridTemplateColumns: "300px 1fr",
  gap: 28,
};

const filter = {
  background: "#ffffff",
  borderRadius: 12,
  padding: 20,
  position: "sticky",
  top: 80,
  height: "fit-content",
  boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
};

const filterTitle = {
  marginBottom: 16,
  fontSize: 16,
  fontWeight: 600,
};

const label = {
  display: "block",
  marginTop: 14,
  marginBottom: 6,
  fontSize: 13,
  fontWeight: 600,
  color: "#374151",
};

const input = {
  width: "100%",
  padding: "9px 10px",
  borderRadius: 8,
  border: "1px solid #d1d5db",
  fontSize: 14,
};

const option = {
  display: "block",
  marginBottom: 6,
  fontSize: 14,
  cursor: "pointer",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 12,
};

const count = {
  fontSize: 13,
  color: "#6b7280",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
  gap: 24,
};

const empty = {
  gridColumn: "1 / -1",
  background: "#ffffff",
  padding: 40,
  borderRadius: 10,
  textAlign: "center",
  color: "#6b7280",
};