import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Demovideo from "../DemoVideo/Demovideo";
import "../styles/LandingPage.css";
import "../styles/Hero.css";
import { useEffect, useState } from "react";
import AboutUs from "../components/AboutUs";

const LandingPage = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [landingData, setLandingData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/landing")
      .then((res) => res.json())
      .then((data) => setLandingData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  if (!landingData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="landing-page">
      <Header />

      <section className="hero">
        <div className="hero-content">
          <h1>{landingData.heroTitle}</h1>
          <p>{landingData.heroDescription}</p>

          <div className="hero-buttons">
            <Link to={landingData.primaryButtonLink} className="btn btn-primary">
              {landingData.primaryButtonText}
            </Link>
            <Link to={landingData.secondaryButtonLink} className="btn btn-secondary">
              {landingData.secondaryButtonText}
            </Link>
          </div>
        </div>

        <div className="hero-side">
          <div className="Right-side-text">
            <h2>{landingData.demoTitle}</h2>
            <p>{landingData.demoDescription}</p>

            <button
              className="demo-btn"
              onClick={() => setShowVideo(true)}
            >
              {landingData.demoButtonText}
            </button>
          </div>
        </div>
      </section>

      {showVideo && (
        <Demovideo
          close={() => setShowVideo(false)}
          link={landingData.demoVideoLink}
        />
      )}

      <AboutUs landingData={landingData} />

      <Footer />
    </div>
  );
};

export default LandingPage;