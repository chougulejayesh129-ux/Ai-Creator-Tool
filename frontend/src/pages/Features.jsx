import React, { useEffect, useState } from "react";
import {
  FileText,
  Flame,
  Palette,
  TrendingUp,
  Lightbulb,
  Rocket,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Features.css";
import { useNavigate } from "react-router-dom";

const Features = () => {
  const [featurePageData, setFeaturePageData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/features-page")
      .then((res) => res.json())
      .then((data) => setFeaturePageData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".ai-ft-reveal");

    const revealOnScroll = () => {
      revealElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, [featurePageData]);

  if (!featurePageData) {
    return <div>Loading...</div>;
  }

  const iconMap = {
    FileText: <FileText size={28} />,
    Flame: <Flame size={28} />,
    Palette: <Palette size={28} />,
    TrendingUp: <TrendingUp size={28} />,
    Lightbulb: <Lightbulb size={28} />,
    Rocket: <Rocket size={28} />,
  };

  const handleClick = () => {
    navigate(featurePageData.ctaButtonRoute);
  };

  return (
    <section id="ai-ft-container">
      <Header />

      {/* Hero Section */}
      <div className="ai-ft-hero ai-ft-reveal">
        <h1>
          {featurePageData.heroTitlePart1}{" "}
          <span>{featurePageData.heroTitleHighlight1}</span>{" "}
          {featurePageData.heroTitlePart2}{" "}
          <span>{featurePageData.heroTitleHighlight2}</span>
        </h1>
        <p>
          {featurePageData.heroDescription}
        </p>
      </div>

      {/* Feature Grid */}
      <div className="ai-ft-grid">
        {featurePageData.features.map((f, idx) => (
          <div
            className={`ai-ft-card ai-ft-reveal ${f.premium ? "ai-ft-premium" : ""}`}
            key={idx}
          >
            {f.premium && (
              <span className="ai-ft-badge">
                {featurePageData.premiumBadgeText}
              </span>
            )}

            <div className="ai-ft-icon">{iconMap[f.icon]}</div>

            <h3>{f.title}</h3>
            <p>{f.desc}</p>

            {f.premium && (
              <button
                className="ai-ft-btn-small"
                onClick={() => navigate(featurePageData.premiumButtonRoute)}
              >
                {featurePageData.premiumButtonText}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="ai-ft-cta ai-ft-reveal">
        <h2>{featurePageData.ctaTitle}</h2>
        <p>{featurePageData.ctaDescription}</p>
        <button className="ai-ft-btn" onClick={handleClick}>
          {featurePageData.ctaButtonText}
        </button>
      </div>

      <Footer />
    </section>
  );
};

export default Features;