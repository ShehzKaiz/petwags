"use client";

import { useEffect, useState } from "react";
import { addToCart } from "@/lib/cart";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>🐾 PetWags Store</h1>

      <div
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        }}
      >
        {products.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #eee",
              padding: 15,
              borderRadius: 10,
            }}
          >
            <img
              src={p.image}
              alt={p.name}
              style={{ width: "100%", height: 180, objectFit: "cover" }}
            />

            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <h2>₹ {p.price}</h2>

            <button
              onClick={() => {
                addToCart(p);
                alert("Added to cart ✅");
              }}
              style={{
                padding: 10,
                width: "100%",
                background: "black",
                color: "white",
                border: "none",
                borderRadius: 5,
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}