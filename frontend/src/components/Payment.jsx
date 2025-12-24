import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/Payment.css';

const Payment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const plan = searchParams.get('plan') || 'pro';

  // Plan configuration
  const planDetails = {
    pro: {
      name: 'Pro Plan',
      price: 19,
      features: [
        'Unlimited credits',
        'Advanced AI tools',
        'No watermark exports',
        'Priority support'
      ]
    },
    business: {
      name: 'Business Plan',
      price: 49,
      features: [
        'Everything in Pro',
        'Team collaboration',
        'Advanced analytics',
        'Dedicated account manager'
      ]
    }
  };

  const currentPlan = planDetails[plan];

  return (
    <div className="payment-page">
      <Header />

      {/* Back Button */}
      <button
        className="back-arrow"
        onClick={() => navigate('/pricing')}
      >
        ←
      </button>

      <section className="payment-wrapper">
        <div className="payment-card">

          {/* LEFT */}
          <div className="payment-left">
            <h2>{currentPlan.name}</h2>
            <p className="amount">
              ${currentPlan.price} <span>/ month</span>
            </p>

            <ul>
              {currentPlan.features.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <div className="guarantee">
              ✔ 14-day money back guarantee
            </div>
          </div>

          {/* RIGHT */}
          <div className="payment-right">
            <h3>Card Details</h3>

            <form>
              <div className="field">
                <label>Full Name</label>
                <input type="text" required />
              </div>

              <div className="field">
                <label>Email</label>
                <input type="email" required />
              </div>

              <div className="field">
                <label>Card Number</label>
                <input type="text" required />
              </div>

              <div className="field-row">
                <div className="field">
                  <label>Expiry</label>
                  <input type="text" required />
                </div>

                <div className="field">
                  <label>CVV</label>
                  <input type="password" required />
                </div>
              </div>

              <button className="pay-btn">
                Pay ${currentPlan.price} & Upgrade
              </button>

              <p className="secure-note">
                🔒 Secure payment powered by SSL encryption
              </p>
            </form>
          </div>

        </div>
      </section>

    
    </div>
  );
};

export default Payment;
