import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaEnvelope, FaPhone, FaMapMarkerAlt, FaHeart, FaArrowRight } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="professional-footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z" fill="currentColor"/>
        </svg>
      </div>

      <div className="footer-main">
        <div className="container">
          <div className="row g-4">
            {/* Brand Column */}
            <div className="col-lg-4 col-md-6">
              <div className="footer-brand">
                <div className="footer-logo">
                  <span className="logo-icon">🎓</span>
                  <div>
                    <h3 className="brand-name">SOTDA</h3>
                    <p className="brand-tagline">Your Career, Our Guidance</p>
                  </div>
                </div>
                <p className="brand-description">
                  Empowering students to make informed career decisions through comprehensive assessment tools, expert guidance, and personalized recommendations.
                </p>
                <div className="footer-social">
                  <a href="#" className="social-link" aria-label="Facebook"><FaFacebook /></a>
                  <a href="#" className="social-link" aria-label="Twitter"><FaTwitter /></a>
                  <a href="#" className="social-link" aria-label="Instagram"><FaInstagram /></a>
                  <a href="#" className="social-link" aria-label="LinkedIn"><FaLinkedin /></a>
                  <a href="#" className="social-link" aria-label="YouTube"><FaYoutube /></a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/career-test">Career Test</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                <li><Link to="/settings">Settings</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div className="col-lg-2 col-md-6">
              <h4 className="footer-heading">Resources</h4>
              <ul className="footer-links">
                <li><Link to="/guidance/10th">After 10th</Link></li>
                <li><Link to="/guidance/12th">After 12th</Link></li>
                <li><Link to="/guidance/graduation">After Graduation</Link></li>
                <li><Link to="/aptitude-test">Aptitude Test</Link></li>
                <li><Link to="/psychometric-test">Psychometric Test</Link></li>
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="col-lg-4 col-md-6">
              <h4 className="footer-heading">Stay Updated</h4>
              <p className="newsletter-text">Subscribe to get latest career guidance and updates.</p>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <div className="newsletter-input">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="newsletter-btn">
                    {subscribed ? '✓' : <FaArrowRight />}
                  </button>
                </div>
                {subscribed && <span className="subscribe-success">Subscribed successfully!</span>}
              </form>
              <div className="footer-contact">
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>support@sotda.in</span>
                </div>
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>New Delhi, India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="copyright-text">
                © {new Date().getFullYear()} SOTDA. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="footer-bottom-links">
                <a href="#">Privacy Policy</a>
                <span className="divider">|</span>
                <a href="#">Terms of Service</a>
                <span className="divider">|</span>
                <a href="#">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
