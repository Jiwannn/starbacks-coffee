import React, { useState } from 'react';
import ReactDOM from 'react-dom';

function ResumeModal({ onClose, resumeImage }) {
  return ReactDOM.createPortal(
    <div className="resume-modal" onClick={onClose}>
      <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="resume-close" aria-label="Close resume" onClick={onClose}>
          ×
        </button>
        <img src={resumeImage} alt="Resume" />
      </div>
    </div>,
    document.body
  );
}

function About(props) {
  const [showResume, setShowResume] = useState(false);
  const [showKurtResume, setShowKurtResume] = useState(false);

  const openPortfolio = () => {
    window.open('https://jiwannnportoflio.netlify.app/', '_blank');
  };

  const openKurtPortfolio = () => {
    window.open('https://kurtescobar.netlify.app/', '_blank');
  };

  return (
    <div className="about-page">
      <div className="about-section">
        <div className="about-header">
          <h1>About Us</h1>
          <p>Welcome to StarBacks Coffee, where passion meets perfection in every cup.</p>
        </div>
        
        <div className="about-content">
          <div className="about-image">
            <img src="/starbacks.jpg" alt="StarBacks Coffee Shop" />
          </div>
          
          <div className="about-text">
            <div className="text-block">
              <h2><i className="fas fa-star"></i> Our Promise</h2>
              <p>At StarBacks, we are committed to excellence in every aspect of our business. From sourcing the finest coffee beans to training our baristas in the art of coffee making, we ensure that every cup we serve meets our high standards of quality and taste.</p>
            </div>
            
            <div className="text-block">
              <h2><i className="fas fa-heart"></i> Our Community</h2>
              <p>We believe in creating more than just great coffee. Our shops are designed to be community spaces where people can connect, work, or simply enjoy a moment of peace in their busy day. We're proud to be part of your daily routine and special moments.</p>
            </div>
          </div>
        </div>

        <div className="team-section">
          <h2>Designer & Developer</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image">
                <img src="/jarnel.jpg" alt="Jarnel Jay Alngog" />
              </div>
              <h3>Jarnel Jay Alngog</h3>
              <p>Full Stack Developer & UI/UX Designer</p>
              <p style={{ color: '#ffd700', fontSize: '1rem', marginBottom: '15px' }}>
                Creator of StarBacks Coffee Website
              </p>
              
              <div className="member-social">
                <a href="https://www.facebook.com/Jwnzxc" className="social-icon" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://www.instagram.com/jwnzxcd?igsh=NTc4MTIwNjQ2YQ==" className="social-icon" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://github.com/Jiwannn" className="social-icon" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i>
                </a>
              </div>

              <div style={{ marginTop: '25px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
                <button 
                  onClick={() => setShowResume(true)}
                  className="resume-btn"
                  style={{
                    background: 'orange',
                    color: 'white',
                    border: 'none',
                    padding: '12px 20px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="fas fa-file-alt" style={{ marginRight: '8px' }}></i>
                  View My Resume
                </button>
                
                <button 
                  onClick={openPortfolio}
                  className="portfolio-btn"
                  style={{
                    background: 'transparent',
                    color: 'orange',
                    border: '2px solid orange',
                    padding: '12px 20px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="fas fa-briefcase" style={{ marginRight: '8px' }}></i>
                  My Portfolio
                </button>
              </div>
            </div>

            <div className="team-member">
              <div className="member-image">
                <img src="/kurt.jfif" alt="Kurt" />
              </div>
              <h3>Kurt Roy Escobar</h3>
              <p>Web Designer</p>
              <p style={{ color: '#ffd700', fontSize: '1rem', marginBottom: '15px' }}>
                Visual and UI Designer for StarBacks
              </p>
              
              <div className="member-social">
                <a href="https://facebook.com/" className="social-icon" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook"></i>
                </a>
                <a href="https://instagram.com/" className="social-icon" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://github.com/" className="social-icon" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-github"></i>
                </a>
              </div>

              <div style={{ marginTop: '25px', display: 'flex', gap: '15px', justifyContent: 'center' }}>
                <button 
                  onClick={() => setShowKurtResume(true)}
                  className="resume-btn"
                  style={{
                    background: 'orange',
                    color: 'white',
                    border: 'none',
                    padding: '12px 20px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="fas fa-file-alt" style={{ marginRight: '8px' }}></i>
                  View My Resume
                </button>
                
                <button 
                  onClick={openKurtPortfolio}
                  className="portfolio-btn"
                  style={{
                    background: 'transparent',
                    color: 'orange',
                    border: '2px solid orange',
                    padding: '12px 20px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className="fas fa-briefcase" style={{ marginRight: '8px' }}></i>
                  My Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="values-section">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <i className="fas fa-award"></i>
              <h3>Quality</h3>
              <p>We never compromise on the quality of our coffee and service.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-handshake"></i>
              <h3>Integrity</h3>
              <p>We conduct our business with honesty and transparency.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-users"></i>
              <h3>Community</h3>
              <p>We build and nurture relationships with our customers and community.</p>
            </div>
            <div className="value-card">
              <i className="fas fa-leaf"></i>
              <h3>Sustainability</h3>
              <p>We are committed to environmentally responsible practices.</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Resume Modals */}
      {showResume && <ResumeModal onClose={() => setShowResume(false)} resumeImage="/Resume.png" />}
      {showKurtResume && <ResumeModal onClose={() => setShowKurtResume(false)} resumeImage="/kurt_resume.jfif" />}
    </div>
  );
}

export default About;