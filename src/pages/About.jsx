import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <>
      {/* About Section */}
      <section className="section about-page">
        <div className="container">
          <h1 className="section-title">About Cocoa Bloom</h1>
          <p className="section-subtitle">We believe chocolate is more than a treat — it's an experience worth slowing down for.</p>

          <div className="about-story">
            <div className="about-story-content">
              <h2 className="about-story-title">Our Story</h2>
              <p>
                Cocoa Bloom was born from a simple belief: that the best moments in life are the ones we savor. 
                Our founders, lifelong chocolate enthusiasts, wanted to capture the magic of watching a hand-crafted 
                chocolate sphere bloom into a velvety cup of hot cocoa — and share that magic with the world.
              </p>
              <p>
                Every Cocoa Bloom bomb is hand-crafted from single-origin Belgian chocolate in small batches. 
                We source the finest cacao, real vanilla beans, and natural ingredients — no artificial powders 
                or high-fructose syrups, ever.
              </p>
            </div>
            <div className="about-story-visual">
              <div className="about-visual-placeholder">
                <span className="about-visual-icon">🍫</span>
                <span>Hand-Crafted with Love</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Everything you need to know about your cocoa journey</p>

          <div className="faq-list">
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item">
                <summary className="faq-question">{faq.q}</summary>
                <p className="faq-answer">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Still Have Questions?</h2>
          <p className="section-subtitle">We'd love to hear from you.</p>
          <p style={{ color: 'var(--color-text-light)', fontSize: '1.0625rem' }}>
            Email us at <a href="mailto:hello@cocoabloom.com">hello@cocoabloom.com</a> or follow us on social media @CocoaBloom
          </p>
        </div>
      </section>
    </>
  );
}

const faqs = [
  {
    q: 'How does the subscription work?',
    a: 'When you subscribe, you\'ll receive a beautifully curated box of 4 hand-crafted cocoa bombs every month. Each box includes 2 limited-edition seasonal flavors and 2 crowd-favorite classics, plus a rotating monthly surprise. You can skip, swap flavors, or cancel anytime from your customer portal.',
  },
  {
    q: 'How do I prepare a cocoa bomb?',
    a: 'It\'s simple! Heat 10-12oz of your favorite milk (whole or oat milk recommended for maximum creaminess) until steaming. Place a cocoa bomb in your mug, slowly pour the hot milk over it, and watch it bloom! Stir gently and enjoy the velvety, marshmallow-topped cocoa.',
  },
  {
    q: 'Can I gift a subscription?',
    a: 'Absolutely! You can purchase a 3, 6, or 12-month gift subscription that will deliver monthly cozy moments. We also offer one-time Gift Boxes — beautifully packaged with an optional handwritten gift note.',
  },
  {
    q: 'What if I have dietary restrictions?',
    a: 'Our cocoa bombs are made with premium ingredients and contain dairy. We recommend checking individual product descriptions. Please contact us if you have specific questions about ingredients.',
  },
  {
    q: 'How is everything shipped?',
    a: 'We ship all orders within 48 hours with careful packaging to ensure your cocoa bombs arrive intact. We use insulated boxes with protective inserts, and in warmer months we include cold packs to prevent melting.',
  },
  {
    q: 'Can I cancel or pause my subscription?',
    a: 'Yes! We offer complete flexibility. You can skip a month, swap flavors, or cancel your subscription anytime with a single click from your customer portal. No questions asked.',
  },
  {
    q: 'Do you offer corporate or bulk gifting?',
    a: 'Yes! We offer bulk pricing for corporate gifts, client thank-yous, and remote team appreciation packages. Contact us at hello@cocoabloom.com for a custom quote.',
  },
];