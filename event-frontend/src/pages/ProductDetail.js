import { useState } from "react";
import StarRating from "../components/StarRating";
import { useEvents } from "../context/EventContext";

export default function ProductDetail({ product, onBack }) {
  const { addEvent } = useEvents();
  const [message, setMessage] = useState("");

  const handleBuy = () => {
    addEvent(product);
    setMessage("✅ Added to Events successfully");
  };

  return (
    <div>
      <button onClick={onBack}>← Back</button>

      <h2>{product.title}</h2>
      <img src={product.image} alt="" style={{ maxWidth: 600 }} />

      <StarRating rating={product.rating} />
      <h3>{product.price === 0 ? "FREE" : `$${product.price}`}</h3>

      <button onClick={handleBuy}>
        {product.price === 0 ? "Download Free" : "Buy Now"}
      </button>

      {message && <p>{message}</p>}
    </div>
  );
}