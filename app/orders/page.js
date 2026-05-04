"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>📦 My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ccc",
              padding: 20,
              marginBottom: 20,
            }}
          >
            <p><b>Amount:</b> ₹{order.amount}</p>

            <p><b>Items:</b></p>
            {order.items.map((item, i) => (
              <p key={i}>
                {item.name} - ₹{item.price}
              </p>
            ))}

            <p><b>Date:</b> {new Date(order.createdAt).toLocaleString()}</p>
          </div>
        ))
      )}
    </div>
  );
}