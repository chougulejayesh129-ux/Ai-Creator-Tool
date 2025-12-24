import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Pricing.css'

const Pricing = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        '10 credits per month',
        'Basic script generation',
        'Caption optimization',
        'Community support',
        '3 thumbnail templates'
      ],
      limitations: [
        'Limited AI features',
        'Watermarked exports'
      ],
      buttonText: 'Get Started Free',
      popular: false
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      description: 'For serious creators',
      features: [
        'Unlimited credits',
        'Advanced AI script generation',
        'Premium caption styles',
        'Priority support',
        '50+ thumbnail templates',
        'Trend analysis',
        'SEO optimization',
        'Export without watermarks'
      ],
      limitations: [],
      buttonText: 'Start Pro Trial',
      popular: false
    },
    {
      name: 'Business',
      price: '$49',
      period: 'per month',
      description: 'For teams and agencies',
      features: [
        'Everything in Pro',
        'Team collaboration (5 users)',
        'Brand kit integration',
        'Advanced analytics',
        'Custom templates',
        'API access',
        'Dedicated account manager',
        'White-label options'
      ],
      limitations: [],
      buttonText: 'Contact Sales',
      popular: false
    }
  ];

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
  }, []);

  return (
    <div className="pricing-page">
      <Header />

      {/* Hero Section */}
      <section className="hero reveal">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Choose Your Creator Plan</h1>
          <p>
            Scale your content creation with AI-powered tools. Start free, upgrade when you're ready.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pricing-cards">
        {plans.map((plan, idx) => {
          // 🔑 Decide where to redirect
          const redirectPath = plan.name === 'Free'
            ? '/auth'
            : `/payment?plan=${plan.name.toLowerCase()}`;

          return (
            <div
              key={idx}
              className={`card reveal ${plan.popular ? 'popular-plan' : ''}`}
            >
              {plan.popular && <div className="popular-badge">👑 Most Popular</div>}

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

              <Link to={redirectPath} className="btn btn-primary">
                {plan.buttonText}
              </Link>
            </div>
          );
        })}
      </section>

      {/* Trial Highlight */}
      <section className="trial-highlight reveal">
        <div className="trial-card">
          <h3>⚡ 14-Day Free Trial</h3>
          <p>Try Pro features risk-free. No credit card required. Cancel anytime.</p>
          <Link to="/auth" className="btn btn-light">
            Start Free Trial
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
