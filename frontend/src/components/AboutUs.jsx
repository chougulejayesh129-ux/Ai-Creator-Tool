import React from "react";
import { Rocket, Lightbulb, Target } from "lucide-react";
import "../styles/AboutUs.css";

const AboutUs = ({ landingData }) => {
  const iconMap = {
    Rocket: <Rocket size={32} />,
    Lightbulb: <Lightbulb size={32} />,
    Target: <Target size={32} />,
  };

  return (
    <section id="about" className="about-us-pro">
      <div className="container about-pro-flex">
        <div className="about-pro-text">
          <h2>{landingData.aboutHeading}</h2>
          <p>{landingData.aboutDescription}</p>

          <div className="about-pro-cards">
            {landingData.aboutCards.map((card, index) => (
              <div className="about-card" key={index}>
                <div className="card-icon">
                  {iconMap[card.icon]}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-pro-image">
          {landingData.aboutImages.map((image, index) => (
            <img key={index} src={image.src} alt={image.alt} />
          ))}
        </div>
      </div>

      <div className="about-pro-tagline">
        <p>{landingData.aboutTagline}</p>
      </div>
    </section>
  );
};

export default AboutUs;