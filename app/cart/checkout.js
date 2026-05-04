"use client";

async function handlePayment() {
  const res = await fetch("/api/create-order", {
    method: "POST",
    body: JSON.stringify({ amount: 500 }), // test ₹500
  });

  const data = await res.json();

  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount: data.amount,
    currency: "INR",
    name: "Petwags",
    description: "Test Payment",
    order_id: data.id,
    handler: function (response) {
      alert("Payment Successful 🎉");
      console.log(response);
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
}

export default function Checkout() {
  return (
    <button onClick={handlePayment}>
      Pay Now
    </button>
  );
}