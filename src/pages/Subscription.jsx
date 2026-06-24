import { Link } from 'react-router-dom';
import './Subscription.css';

const plans = [
  {
    name: 'Monthly',
    price: '$29.99',
    period: '/month',
    desc: 'Billed monthly. Cancel, skip, or swap flavors anytime with a single click.',
    features: [
      '4 artisanal cocoa bombs per month (2 seasonal + 2 classics)',
      'Rotating monthly surprise (gourmet stirrers, toppings, etc.)',
      'Flavor Explorer Guide with tasting profiles',
      'Free shipping',
      'Cancel anytime',
    ],
    stripeLink: 'https://buy.stripe.com/test_00g4j9bP34bG6pO5kl',
    popular: false,
  },
  {
    name: 'Annual',
    price: '$299',
    period: '/year',
    desc: 'Best value — you save $60 (2 months free)! Lock in the lowest price.',
    features: [
      '48 cocoa bombs per year — all seasonal rotations',
      'Rotating monthly surprise in every box',
      'Flavor Explorer Guide with every delivery',
      'Free shipping on all boxes',
      'Priority access to limited-edition drops',
      'Exclusive annual subscriber gift',
    ],
    stripeLink: 'https://buy.stripe.com/test_00g4j9bP34bG6pO5kl',
    popular: true,
  },
];

export default function Subscription() {
  return (
    <section className="section subscription-page">
      <div className="container">
        <h1 className="section-title">Moments of Cozy, Delivered</h1>
        <p className="section-subtitle">Your monthly passport to chocolate paradise. Each curated box contains four hand-crafted artisanal cocoa bombs packed with premium gourmet cocoa, fluffy vanilla marshmallows, and a rotating menu of exclusive seasonal flavors.</p>
        <div className="subscription-grid">
          {plans.map((plan, i) => (
            <div key={i} className={`plan-card ${plan.popular ? 'plan-popular' : ''}`}>
              {plan.popular && <span className="plan-badge">Best Value — Save $60</span>}
              <h2 className="plan-name">{plan.name}</h2>
              <div className="plan-price">
                <span className="plan-amount">{plan.price}</span>
                <span className="plan-period">{plan.period}</span>
              </div>
              <p className="plan-desc">{plan.desc}</p>
              <ul className="plan-features">
                {plan.features.map((f, j) => (
                  <li key={j} className="plan-feature">✓ {f}</li>
                ))}
              </ul>
              <a href={plan.stripeLink} className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%', justifyContent: 'center' }} target="_blank" rel="noopener noreferrer">
                Subscribe {plan.name}
              </a>
            </div>
          ))}
        </div>
        <div className="subscription-note">
          <p><strong>What’s in every box:</strong> 4 Signature Artisanal Cocoa Bombs (2 limited-edition seasonal + 2 crowd-favorite classics), a rotating gourmet surprise, and a beautifully illustrated Flavor Explorer Guide.</p>
          <p style={{ marginTop: '12px' }}>Want to gift a subscription? <Link to="/gift-box">Check out our Gift Box →</Link></p>
        </div>
      </div>
    </section>
  );
}