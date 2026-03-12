import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Demovideo from "../DemoVideo/Demovideo";
import "../styles/LandingPage.css";
import "../styles/Hero.css";
import { useState } from "react";
import AboutUs from "../components/AboutUs";
import { aiCreatorToolText } from "../utils/constant";

const LandingPage = () => {

  const [showVideo, setShowVideo] = useState(false);
  return (
    <div className="landing-page">
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>{aiCreatorToolText}</h1>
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
      <AboutUs />

      <Footer />
    </div>
  );
};

export default LandingPage;
