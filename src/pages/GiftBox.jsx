import { Link } from 'react-router-dom';
import './GiftBox.css';

const giftOptions = [
  {
    name: 'The Cocoa Bloom Gift Box',
    price: '$34.99',
    desc: 'The ultimate gift of interactive warmth and delight. One-time purchase — no subscription required.',
    contents: [
      'Classic Velvet — Belgian milk chocolate with vanilla marshmallows',
      'Salted Caramel Swirl — dark chocolate with gooey sea salt caramel',
      'Double Chocolate Fudge — rich dark cocoa for true purists',
      "S'mores Campfire — graham cracker crust with toasted marshmallows",
    ],
    stripeLink: 'https://buy.stripe.com/00w00jeZUa6Bbe49zX8EM05',
    popular: true,
  },
  {
    name: 'Deluxe Gift Set',
    price: '$49.99',
    desc: 'Everything in the Gift Box, plus our Signature 16oz double-walled ceramic mug and a festive themed sleeve.',
    contents: [
      '4 best-selling artisanal cocoa bombs',
      'Signature 16oz ceramic mug (matte-cream, gold logo)',
      'Choice of themed gift sleeve',
      'Handwritten gift note on heavy-stock card',
    ],
    stripeLink: 'https://buy.stripe.com/00w00jeZUa6Bbe49zX8EM05',
    popular: false,
  },
  {
    name: 'Gift Subscription',
    price: '$29.99/mo',
    desc: 'Give the gift that keeps giving. Send a 3, 6, or 12-month subscription that delivers cozy moments all year.',
    contents: [
      'Monthly delivery of 4 artisanal cocoa bombs',
      'All seasonal flavor rotations',
      'Rotating monthly surprise in every box',
      'Customizable duration (3, 6, or 12 months)',
    ],
    stripeLink: 'https://buy.stripe.com/00w00jeZUa6Bbe49zX8EM05',
    popular: false,
  },
];

export default function GiftBox() {
  return (
    <section className="section giftbox-page">
      <div className="container">
        <h1 className="section-title">Send a Hug in a Mug</h1>
        <p className="section-subtitle">Looking for the perfect way to say "thank you," "happy birthday," or "I'm thinking of you"? Our beautifully designed gift boxes are ready to impress — with an optional handwritten personal note.</p>
        <div className="grid-3">
          {giftOptions.map((g, i) => (
            <div key={i} className={`gift-card ${g.popular ? 'gift-popular' : ''}`}>
              {g.popular && <span className="gift-badge">Most Popular</span>}
              <h3 className="gift-card-title">{g.name}</h3>
              <p className="gift-card-price">{g.price}</p>
              <p className="gift-card-desc">{g.desc}</p>
              <ul className="gift-card-contents">
                {g.contents.map((c, j) => (
                  <li key={j} className="gift-card-content-item">✓ {c}</li>
                ))}
              </ul>
              <a href={g.stripeLink} className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }} target="_blank" rel="noopener noreferrer">
                Order Now
              </a>
            </div>
          ))}
        </div>
        <div className="gift-note">
          <p>All gift boxes include an optional handwritten gift note on custom heavy-stock card. Add it at checkout. <br />Need it by a specific date? <Link to="/about">Contact us</Link> and we'll make it happen.</p>
        </div>
      </div>
    </section>
  );
}