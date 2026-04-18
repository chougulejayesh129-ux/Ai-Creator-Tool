import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Pricing.css';

const Pricing = () => {
  const [pricingData, setPricingData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/pricing-page")
      .then((res) => res.json())
      .then((data) => setPricingData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
      revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 100) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    return () => window.removeEventListener('scroll', revealOnScroll);
  }, [pricingData]);

  if (!pricingData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="pricing-page">
      <Header />

      {/* Hero Section */}
      <section className="pricing-hero reveal">
        <div className="hero-content-pricing">
          <h1>{pricingData.heroTitle}</h1>
          <p>{pricingData.heroDescription}</p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pricing-cards">
        {pricingData.plans.map((plan, idx) => (
          <div
            key={idx}
            className={`card reveal ${plan.popular ? 'popular-plan' : ''}`}
          >
            {plan.popular && (
              <div className="popular-badge">
                {pricingData.popularBadgeText}
              </div>
            )}

            <h3>{plan.name}</h3>
            <p className="plan-description">{plan.description}</p>

            <div className="plan-price">
              <span className="price">{plan.price}</span>
              <span className="period">/ {plan.period}</span>
            </div>

            <ul className="plan-features">
              {plan.features.map((feat, i) => (
                <li key={i}>
                  <span className="feature-icon">✓</span>
                  <span>{feat}</span>
                </li>
              ))}

              {plan.limitations.map((lim, i) => (
                <li key={i} className="limitation">
                  <span className="limitation-icon">×</span>
                  <span>{lim}</span>
                </li>
              ))}
            </ul>

            <Link to={plan.redirectPath} className="btn btn-primary">
              {plan.buttonText}
            </Link>
          </div>
        ))}
      </section>

      {/* Trial Highlight */}
      <section className="trial-highlight reveal">
        <div className="trial-card">
          <h3>{pricingData.trialTitle}</h3>
          <p>{pricingData.trialDescription}</p>
          <Link to={pricingData.trialButtonLink} className="btn btn-light">
            {pricingData.trialButtonText}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;