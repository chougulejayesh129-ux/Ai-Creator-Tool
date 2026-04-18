import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  const location = useLocation();
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/footer")
      .then((res) => res.json())
      .then((data) => setFooterData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!footerData) {
    return <div>Loading...</div>;
  }

  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand">
              <div className="footer-logo"></div>
              <span className="footer-title">{footerData.brandTitle}</span>
            </div>

            <p className="footer-desc">
              {footerData.brandDescription}
            </p>

            <div className="footer-social">
              {footerData.socialIcons.map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="social-icon"
                >
                  <svg viewBox={item.viewBox} fill="currentColor">
                    <path d={item.svgPath} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerData.footerSections.map((section, i) => (
            <div key={i}>
              <h3 className="footer-heading">{section.title}</h3>

              <div className="footer-links">
                {section.links.map((link, j) => (
                  link.scrollToId ? (
                    <a
                      key={j}
                      href={`#${link.scrollToId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        if (location.pathname === '/') {
                          scrollToSection(link.scrollToId);
                        } else {
                          window.location.href = `/#${link.scrollToId}`;
                        }
                      }}
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link key={j} to={link.path}>{link.name}</Link>
                  )
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            &copy; Made By{' '}
            <span style={{ color: '#667eea', fontWeight: 600 }}>
              {footerData.madeBy}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;