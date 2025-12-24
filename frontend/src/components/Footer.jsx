import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ 
      background: '#1a202c', 
      color: '#a0aec0', 
      padding: '80px 20px 40px', 
      position: 'relative', 
      overflow: 'hidden'
    }}>
      {/* Gradient Glow Effects */}
      <div style={{
        content: '""',
        position: 'absolute',
        top: '-50px',
        left: '-50px',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(102,126,234,0.4), transparent 70%)',
        filter: 'blur(60px)'
      }}></div>
      <div style={{
        content: '""',
        position: 'absolute',
        bottom: '-50px',
        right: '-50px',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(118,75,162,0.4), transparent 70%)',
        filter: 'blur(60px)'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '32px',
          marginBottom: '48px'
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{
                width: '42px',
                height: '42px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '22px',
                color: 'white',
                boxShadow: '0 6px 12px rgba(118,75,162,0.3)',
                transform: 'translateZ(0)',
                transition: 'all 0.3s ease'
              }}>✨</div>
              <span style={{ fontSize: '20px', fontWeight: '700', color: 'white' }}>Creator Tools</span>
            </div>
            <p style={{ marginBottom: '24px', lineHeight: 1.6 }}>
              AI-powered tools to help creators make viral content faster and smarter.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              {['🐦','📷','📺'].map((icon, i) => (
                <a key={i} href={0} style={{
                  color: '#a0aec0',
                  fontSize: '22px',
                  transition: 'all 0.3s ease',
                  transform: 'translateZ(0)'
                }}
                  onMouseEnter={e => e.currentTarget.style.transform='scale(1.3) rotate(8deg)'}
                  onMouseLeave={e => e.currentTarget.style.transform='scale(1) rotate(0deg)'}
                >{icon}</a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {[
            { title: 'Product', links: ['Features','Pricing','Support'] },
            { title: 'Resources', links: ['Blog','Help Center','Templates','Case Studies'] },
            { title: 'Company', links: ['About','Careers','Privacy','Terms'] }
          ].map((section, i) => (
            <div key={i}>
              <h3 style={{ marginBottom: '16px', color: 'white', fontSize: '18px', fontWeight: 600 }}>{section.title}</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {section.links.map((link, j) => (
                  <Link key={j} to="#" style={{
                    color: '#a0aec0',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease'
                  }}
                    onMouseEnter={e => e.currentTarget.style.color='#fff'}
                    onMouseLeave={e => e.currentTarget.style.color='#a0aec0'}
                  >
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid #2d3748', paddingTop: '32px', textAlign: 'center', fontSize: '14px' }}>
          <p>&copy; Made By <span style={{ color: '#667eea', fontWeight: 600 }}>Jayesh Chougule</span></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
