import React, { useEffect } from "react";
import { FileText, Flame, Palette, TrendingUp, Lightbulb, Rocket } from "lucide-react";
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/Features.css'
import { useNavigate } from "react-router-dom";

const features = [
  {
    title: "AI Script Generator",
    desc: "Generate high-converting scripts for Reels, YouTube, or Shorts instantly using AI.",
    icon: <FileText size={28} />,
    premium: false
  },
  {
    title: "Caption & Hashtag Wizard",
    desc: "Craft perfect captions and trending hashtags that boost engagement effortlessly.",
    icon: <Flame size={28} />,
    premium: false
  },
  {
    title: "Thumbnail Editor",
    desc: "Design professional thumbnails with smart AI layouts and color optimization.",
    icon: <Palette size={28} />,
    premium: true
  },
  {
    title: "Trend Analyzer",
    desc: "Stay ahead of the curve by tracking what’s trending across social media platforms.",
    icon: <TrendingUp size={28} />,
    premium: true
  },
  {
    title: "Content Insights",
    desc: "Get real-time analytics and actionable tips to maximize reach and growth.",
    icon: <Lightbulb size={28} />,
    premium: true
  },
  {
    title: "Creator Growth Tools",
    desc: "Access all-in-one utilities built to simplify the creator journey and amplify success.",
    icon: <Rocket size={28} />,
    premium: false
  }
];

const Features = () => {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".ai-ft-reveal");
    const revealOnScroll = () => {
      revealElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) el.classList.add("active");
      });
    };
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/auth");
  };


  return (

    <section id="ai-ft-container">
      <Header />
      {/* Hero Section */}
      <div className="ai-ft-hero ai-ft-reveal">
        <h1>
          Empowering <span>Creators</span> with <span>AI Innovation</span>
        </h1>
        <p>
          The <strong>AI Creator Tool</strong> gives influencers and marketers the power to create, analyze, and grow faster than ever before.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="ai-ft-grid">
        {features.map((f, idx) => (
          <div
            className={`ai-ft-card ai-ft-reveal ${f.premium ? "ai-ft-premium" : ""}`}
            key={idx}
          >
            {f.premium && <span className="ai-ft-badge">Premium</span>}
            <div className="ai-ft-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
            {f.premium && <button className="ai-ft-btn-small" onClick={() => navigate("/pricing")}>Unlock Now</button>}
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="ai-ft-cta ai-ft-reveal">
        <h2>Ready to Create Smarter?</h2>
        <p>Start your free trial today and experience the future of content creation.</p>
        <button className="ai-ft-btn" onClick={handleClick}>Get Started</button>
      </div>

      {/* Footer */}
     
      <Footer />
    </section>
  );
};

export default Features;
