import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";

export default function Marketplace() {
  const [search, setSearch] = useState("");
  const [sales, setSales] = useState([]);
  const [rating, setRating] = useState(0);
  const [date, setDate] = useState("any");

  const filtered = products.filter(p => {
    if (!p.title.toLowerCase().includes(search.toLowerCase())) return false;
    if (sales.length && !sales.includes(p.sales)) return false;
    if (rating && p.rating < rating) return false;
    if (date === "year" && p.year !== 2024) return false;
    return true;
  });

  return (
    <div style={{ display: "flex" }}>
      <FilterSidebar
        sales={sales}
        setSales={setSales}
        rating={rating}
        setRating={setRating}
        date={date}
        setDate={setDate}
      />

      <div style={{ flex: 1, padding: 20 }}>
        <h2>Event Dashboards ({filtered.length} items)</h2>

        <input
          placeholder="Search dashboards..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: 300, padding: 8, marginBottom: 20 }}
        />

        <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: 20
  }}
>
  {filtered.map(item => (
    <ProductCard key={item.id} product={item} />
  ))}
</div>
      </div>
    </div>
  );
}