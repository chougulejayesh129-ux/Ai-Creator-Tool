import React from 'react'
import { Rocket, Lightbulb, Target } from "lucide-react";
import "../styles/AboutUs.css";


const AboutUs = () => {
  return (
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
              <div className="card-icon">
                <Rocket size={32} />
              </div>
              <h3>Our Mission</h3>
              <p>
                Make content creation effortless and maximize reach with
                AI-powered solutions that save time and spark creativity.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <Lightbulb size={32} />
              </div>
              <h3>Our Vision</h3>
              <p>
                Become the go-to platform for creators worldwide, enabling
                them to grow faster, smarter, and more efficiently.
              </p>
            </div>

            <div className="about-card">
              <div className="card-icon">
                <Target size={32} />
              </div>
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

      <div className="about-pro-tagline">
        <p>
          “Creating smarter, faster, and more impactful content — powered by
          AI.”
        </p>
      </div>
    </section>
  )
}

export default AboutUs
