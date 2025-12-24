import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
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
        </div>
      </section>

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

      {/* CTA Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Ready to 10x Your Content Creation?</h2>
            <p>
              Join thousands of creators who've already transformed their
              workflow with AI.
            </p>
            <Link to="/auth" className="btn btn-primary">
              Start Your Free Trial →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
