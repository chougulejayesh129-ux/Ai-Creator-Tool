import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import "../styles/Payment.css";

const Payment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedPlanKey = searchParams.get("plan") || "pro";

  const [paymentPageData, setPaymentPageData] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/payment-page")
      .then((res) => res.json())
      .then((data) => setPaymentPageData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  if (!paymentPageData) {
    return <div>Loading...</div>;
  }

  const currentPlan =
    paymentPageData.plans.find((plan) => plan.key === selectedPlanKey) ||
    paymentPageData.plans[0];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/payment-orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          cardNumber: formData.cardNumber,
          expiry: formData.expiry,
          cvv: formData.cvv,
          planKey: currentPlan.key,
          planName: currentPlan.name,
          amount: currentPlan.price,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("Payment order saved successfully!");
        setFormData({
          fullName: "",
          email: "",
          cardNumber: "",
          expiry: "",
          cvv: "",
        });
      } else {
        console.log(data);
      }
    } catch (error) {
      console.log("Submit error:", error);
    }
  };

  return (
    <div className="payment-page">
      <Header />

      {/* Back Button */}
      <button
        className="back-arrow"
        onClick={() => navigate(paymentPageData.backButtonRoute)}
      >
        ←
      </button>

      <section className="payment-wrapper">
        <div className="payment-card">
          {/* LEFT */}
          <div className="payment-left">
            <h2>{currentPlan.name}</h2>
            <p className="amount">
              ${currentPlan.price} <span>{paymentPageData.periodText}</span>
            </p>

            <ul>
              {currentPlan.features.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="guarantee">
              {paymentPageData.guaranteeText}
            </div>
          </div>

          {/* RIGHT */}
          <div className="payment-right">
            <h3>{paymentPageData.cardDetailsHeading}</h3>

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label>{paymentPageData.fullNameLabel}</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>{paymentPageData.emailLabel}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field">
                <label>{paymentPageData.cardNumberLabel}</label>
                <input
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field-row">
                <div className="field">
                  <label>{paymentPageData.expiryLabel}</label>
                  <input
                    type="text"
                    name="expiry"
                    value={formData.expiry}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label>{paymentPageData.cvvLabel}</label>
                  <input
                    type="password"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="pay-btn">
                Pay ${currentPlan.price} {paymentPageData.payButtonSuffix}
              </button>

              <p className="secure-note">
                {paymentPageData.secureNote}
              </p>

              {successMessage && (
                <p style={{ color: "green", marginTop: "10px" }}>
                  {successMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Payment;