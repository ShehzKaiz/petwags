"use client";

import { useEffect, useState, useMemo } from "react";

function loadRazorpay() {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    try {
      const data = localStorage.getItem("cart");
      const parsed = data ? JSON.parse(data) : [];
      setCart(parsed);
    } catch {
      setCart([]);
    }
  }, []);

  const updateCart = (updated) => {
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const increaseQty = (index) => {
    const updated = [...cart];
    updated[index].qty = (updated[index].qty || 1) + 1;
    updateCart(updated);
  };

  const decreaseQty = (index) => {
    const updated = [...cart];
    const qty = updated[index].qty || 1;
    if (qty > 1) {
      updated[index].qty = qty - 1;
      updateCart(updated);
    }
  };

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    updateCart(updated);
  };

  const totalAmount = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );
  }, [cart]);

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const ok = await loadRazorpay();
    if (!ok) {
      alert("Razorpay failed to load");
      return;
    }

    const res = await fetch("/api/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ items: cart }),
    });

    const data = await res.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: data.order.amount,
      currency: "INR",
      name: "Petwags",
      description: "Order Payment",
      order_id: data.order.id,

      handler: async function (response) {
        console.log("PAYMENT RESPONSE:", response);
        console.log("CART SENT:", cart);

        await fetch("/api/verify-payment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            items: cart,
            amount: totalAmount,
          }),
        });

        alert("Payment successful 🎉");
        localStorage.removeItem("cart");
        window.location.reload();
      },

      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
              <p><b>{item.name}</b></p>
              <p>₹{item.price}</p>

              <div>
                <button onClick={() => decreaseQty(index)}>-</button>
                <span style={{ margin: "0 10px" }}>{item.qty || 1}</span>
                <button onClick={() => increaseQty(index)}>+</button>
              </div>

              <button
                onClick={() => removeItem(index)}
                style={{ marginTop: 10, background: "red", color: "white", border: "none", padding: "5px 10px" }}
              >
                Remove
              </button>
            </div>
          ))}

          <h3>Total Amount: ₹{totalAmount}</h3>

          <button
            onClick={handleCheckout}
            style={{ marginTop: 20, padding: "10px 20px", background: "green", color: "white", border: "none" }}
          >
            Pay Now
          </button>
        </>
      )}
    </div>
  );
}