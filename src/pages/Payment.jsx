import React from "react";
import { motion } from "framer-motion";
import "./Payment.css";

const Payment = () => {
  const loadRazorpay = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const displayRazorpay = async () => {
    const res = await loadRazorpay("https://checkout.razorpay.com/v1/checkout.js");
    if (!res) {
      alert("Razorpay SDK failed to load. Please check your connection.");
      return;
    }

    const options = {
      key: "rzp_test_1DP5mmOlF5G5ag",
      currency: "INR",
      amount: 49900,
      name: "City Helper",
      description: "Portfolio Premium Upgrade",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6a/Razorpay_logo.svg",
      handler: function (response) {
        alert(`✅ Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
      },
      prefill: {
        name: "Your Name",
        email: "you@example.com",
        contact: "9999999999",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div className="payment-wrapper">
      <motion.div
        className="payment-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2>Upgrade Your Portfolio 🚀</h2>
        <p className="payment-desc">
          Unlock premium features — host your travel portfolio, get priority client access,
          and grow your opportunities.
        </p>

        <div className="plan-box">
          <h3>City Helper Premium Plan</h3>
          <p>Perfect for freelancers, creators & travel bloggers</p>
          <div className="plan-price">₹499 <span>/month</span></div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={displayRazorpay}
          className="pay-now-btn"
        >
          Pay Now
        </motion.button>

        <p className="secure-note">🔒 Secure payment powered by Razorpay</p>
      </motion.div>
    </div>
  );
};

export default Payment;
