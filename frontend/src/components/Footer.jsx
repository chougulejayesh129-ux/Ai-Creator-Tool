import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  // Footer sections with proper paths
  const footerSections = [
    {
      title: 'Product',
      links: [
        { name: 'Features', path: '/features' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Support', path: '/support' } // small letters, match route
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Help Center', path: '/support' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About', path: '/' }
      ]
    }
  ];

  // Social icons with dummy links for now
  const socialIcons = [
    { icon: '🐦', url: 'https://twitter.com' },
    { icon: '📷', url: 'https://instagram.com' },
    { icon: '📺', url: 'https://youtube.com' }
  ];

  return (
    <footer className="footer-wrapper">

      <div className="footer-container">

        <div className="footer-grid">

          {/* Brand */}
          <div>
            <div className="footer-brand">
              <div className="footer-logo">✨</div>
              <span className="footer-title">Creator Tools</span>
            </div>

            <p className="footer-desc">
              AI-powered tools to help creators make viral content faster and smarter.
            </p>

            <div className="footer-social">
              {socialIcons.map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerSections.map((section, i) => (
            <div key={i}>
              <h3 className="footer-heading">{section.title}</h3>

              <div className="footer-links">
                {section.links.map((link, j) => (
                  <Link key={j} to={link.path}>
                    {link.name}
                  </Link>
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
              Jayesh Chougule
            </span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
