import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2 className="logo">The Academic Editorial</h2>
          <p>Empowering the next generation of thought leaders through high-fidelity curated education and editorial excellence.</p>
          <div className="social-icons">
             <span className="sc-icon">@</span>
             <span className="sc-icon">in</span>
             <span className="sc-icon">tw</span>
          </div>
        </div>
        <div className="footer-links">
          <div className="link-column">
            <h3>PLATFORM</h3>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Teach</a>
            <a href="#">Resources</a>
          </div>
          <div className="link-column">
            <h3>SUPPORT</h3>
            <a href="#">Help Center</a>
            <a href="#">Contact</a>
            <a href="#">FAQ</a>
            <a href="#">Pricing</a>
          </div>
          <div className="link-column">
            <h3>LEGAL & TERMS</h3>
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Cookie Settings</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} The Academic Editorial. All rights reserved.</p>
        <p>Designed with intention  -  v1.0.4</p>
      </div>
    </footer>
  );
};

export default Footer;
