import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Demovideo from "../DemoVideo/Demovideo";
import "../styles/LandingPage.css";
import { useState } from "react";

const LandingPage = () => {

  const [showVideo, setShowVideo] = useState(false);
  return (
    <div className="landing-page">
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>AI-Powered Creator Tools</h1>
          <p>
            Generate viral scripts, optimize captions, and create stunning
            thumbnails with AI. The all-in-one toolkit for YouTube, Instagram,
            and TikTok creators.
          </p>

          <div className="hero-buttons">
            <Link to="/auth" className="btn btn-primary">
              Start Creating Free →
            </Link>
            <Link to="/auth" className="btn btn-secondary">
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-side">
          <div className="Right-side-text">
            <h2>See How It Works in 60 Seconds </h2>
            <p>No long tutorials — just a quick demo showing how you can create viral scripts, captions & thumbnails in minutes</p>

            <button
              className="demo-btn"
              onClick={() => setShowVideo(true)}
            >
             → Watch Demo
            </button>
          </div>
        </div>
      </section>

       {/* Popup Call */}
      {showVideo && (
        <Demovideo close={() => setShowVideo(false)} 
         link="https://youtu.be/0bDxcktC7yU?si=U5Exz4ZAeYO6l-xv"
        />
        
      )}

      {/* About Us Section */}
      <section id="about" className="about-us-pro">
        <div className="container about-pro-flex">
          {/* Left Side - Text */}
          <div className="about-pro-text">
            <h2>About AI Creator Tool</h2>
            <p>
              We empower creators, influencers, and marketers to produce amazing
              content faster and smarter. Our AI-driven platform simplifies
              scriptwriting, thumbnail creation, caption optimization, and trend
              analysis.
            </p>

            <div className="about-pro-cards">
              <div className="about-card">
                <div className="card-icon">🚀</div>
                <h3>Our Mission</h3>
                <p>
                  Make content creation effortless and maximize reach with
                  AI-powered solutions that save time and spark creativity.
                </p>
              </div>

              <div className="about-card">
                <div className="card-icon">💡</div>
                <h3>Our Vision</h3>
                <p>
                  Become the go-to platform for creators worldwide, enabling
                  them to grow faster, smarter, and more efficiently.
                </p>
              </div>

              <div className="about-card">
                <div className="card-icon">🎯</div>
                <h3>Our Values</h3>
                <p>
                  Innovation, creativity, reliability, and empowering creators
                  with intuitive AI tools that actually work.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Images */}
          <div className="about-pro-image">
            <img
              src="https://thumbs.dreamstime.com/b/youtube-instagram-icons-pinned-cork-bulletin-board-kiev-ukraine-march-round-printed-paper-102631685.jpg"
              alt="Social Media Platforms"
            />
            <img
              src="https://miro.medium.com/v2/resize:fit:1400/0*6TVj0ZFaydd-iKcp.png"
              alt="AI Creator Tools"
            />
          </div>
        </div>

        {/* Centered Tagline */}
        <div className="about-pro-tagline">
          <p>
            “Creating smarter, faster, and more impactful content — powered by
            AI.”
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
