import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <img src="/brand/logo-icon.png" alt="" className="footer-icon" />
          <h3 className="footer-heading">Cocoa Bloom</h3>
          <p className="footer-tagline">Artisanal hot cocoa bombs, delivered monthly.</p>
        </div>
        <div className="footer-links">
          <h4 className="footer-label">Shop</h4>
          <Link to="/products">All Products</Link>
          <Link to="/subscription">Subscribe</Link>
          <Link to="/gift-box">Gift Boxes</Link>
        </div>
        <div className="footer-links">
          <h4 className="footer-label">Company</h4>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="footer-links">
          <h4 className="footer-label">Legal</h4>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Cocoa Bloom. All rights reserved.</p>
      </div>
    </footer>
  );
}