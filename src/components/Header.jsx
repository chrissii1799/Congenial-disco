import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner container">
        <Link to="/" className="header-logo">
          <img src="/brand/logo-primary.png" alt="Cocoa Bloom" className="header-logo-img" />
          <span className="header-logo-text">Cocoa Bloom</span>
        </Link>
        <nav className="header-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/subscription" className="nav-link">Subscribe</Link>
          <Link to="/gift-box" className="nav-link">Gift Box</Link>
          <Link to="/about" className="nav-link">About</Link>
        </nav>
      </div>
    </header>
  );
}