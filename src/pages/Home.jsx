import { Link } from 'react-router-dom';
import './Home.css';

const features = [
  {
    icon: '🍫',
    title: 'Hand-Crafted Artisan Bombs',
    desc: 'Single-origin Belgian chocolate spheres, hand-tempered and packed with premium gourmet cocoa and fluffy vanilla marshmallows.',
  },
  {
    icon: '🌿',
    title: 'Seasonal Flavor Rotations',
    desc: 'Exclusive monthly curation — pumpkin spice, peppermint bark, lavender-vanilla, and more small-batch seasonal surprises.',
  },
  {
    icon: '🎁',
    title: 'Gift-Ready, Every Time',
    desc: 'Beautifully packaged in a deep chocolate matte box with gold foil accents, golden tissue paper, and a handwritten gift note option.',
  },
];

const products = [
  {
    name: 'The Cocoa Bloom Subscription',
    price: '$29.99/mo',
    desc: 'Your monthly passport to chocolate paradise. Four hand-crafted artisanal cocoa bombs with rotating seasonal flavors delivered to your door.',
    link: '/subscription',
    cta: 'Subscribe Now',
  },
  {
    name: 'The Cocoa Bloom Gift Box',
    price: '$34.99',
    desc: 'Send a hug in a mug. A one-time collection of four best-selling artisanal cocoa bombs in an exquisite, eco-friendly gift box.',
    link: '/gift-box',
    cta: 'Order Gift Box',
  },
  {
    name: 'Premium Add-Ons',
    price: 'From $4.99',
    desc: 'The Signature 16oz double-walled ceramic mug, seasonal gift sleeves, and extra bomb duos to stretch the magic.',
    link: '/products',
    cta: 'Explore Add-Ons',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <h1 className="hero-title">Unwrap. Drop. <span className="text-gold">Watch it Bloom.</span></h1>
            <p className="hero-subtitle">
              Drop a Cocoa Bloom artisanal chocolate sphere into hot milk and witness a velvety flavor explosion bloom before your eyes. The ultimate cozy ritual, delivered.
            </p>
            <div className="hero-actions">
              <Link to="/subscription" className="btn btn-primary">Subscribe Now</Link>
              <Link to="/gift-box" className="btn btn-secondary">Send a Gift</Link>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/brand/hero-image.png" alt="Cocoa Bloom cozy experience" className="hero-image" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Moments of Cozy, Delivered</h2>
          <p className="section-subtitle">Each elegant box is an experience — unwrap a hand-crafted chocolate sphere, drop it in hot milk, and watch it bloom into pure comfort.</p>
          <div className="grid-3 features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Our Offerings</h2>
          <p className="section-subtitle">Choose your perfect cocoa experience</p>
          <div className="grid-3">
            {products.map((p, i) => (
              <div key={i} className="product-card">
                <h3 className="product-card-title">{p.name}</h3>
                <p className="product-card-price">{p.price}</p>
                <p className="product-card-desc">{p.desc}</p>
                <Link to={p.link} className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section">
        <div className="container cta-inner">
          <h2 className="cta-title">Ready to Experience the Bloom?</h2>
          <p className="cta-text">Join thousands of cozy cocoa lovers. Your first box ships within 48 hours. Pause or cancel anytime.</p>
          <div className="cta-actions">
            <Link to="/subscription" className="btn btn-primary btn-lg">Get Started</Link>
            <Link to="/gift-box" className="btn btn-secondary btn-lg" style={{ color: 'var(--color-cream)', borderColor: 'var(--color-gold)' }}>Send a Gift</Link>
          </div>
        </div>
      </section>
    </>
  );
}