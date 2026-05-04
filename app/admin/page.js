"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data));
  }, []);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.amount,
    0
  );

  return (
    <div style={{ padding: 40 }}>
      <h1>📊 Admin Dashboard</h1>

      <h2>Total Orders: {orders.length}</h2>
      <h2>Total Revenue: ₹{totalRevenue}</h2>

      <hr style={{ margin: "20px 0" }} />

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
            <p><b>Order ID:</b> {order.orderId}</p>
            <p><b>Payment ID:</b> {order.paymentId}</p>
            <p><b>Amount:</b> ₹{order.amount}</p>
            <p><b>User:</b> {order.userEmail}</p>
            <p>
              <b>Date:</b>{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>

            <p><b>Items:</b></p>
            {order.items.map((item, i) => (
              <p key={i}>
                {item.name} - ₹{item.price} × {item.qty || 1}
              </p>
            ))}
          </div>
        ))
      )}
    </div>
  );
}