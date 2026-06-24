import { Link } from 'react-router-dom';
import './Products.css';

const allProducts = [
  {
    name: 'Classic Velvet',
    price: '$9.99',
    desc: 'Rich Belgian milk chocolate shell packed with premium organic cocoa and mini vanilla marshmallows.',
    badge: 'Best Seller',
  },
  {
    name: 'Salted Caramel Swirl',
    price: '$10.99',
    desc: 'Decadent dark chocolate shell with a gooey sea salt caramel core and espresso-infused cocoa mix.',
    badge: 'Seasonal',
  },
  {
    name: 'Double Chocolate Fudge',
    price: '$10.99',
    desc: 'Deep, rich dark chocolate bomb designed for true cocoa purists. Twice the chocolate, twice the bliss.',
    badge: null,
  },
  {
    name: "S'mores Campfire",
    price: '$10.99',
    desc: 'Milk chocolate shell with graham cracker crust, premium cocoa, and toasted marshmallows.',
    badge: 'Fan Favorite',
  },
  {
    name: 'Peppermint Bark',
    price: '$10.99',
    desc: 'Crisp peppermint dark chocolate with crushed candy cane topping. A winter classic.',
    badge: 'Limited Edition',
  },
  {
    name: 'Lavender-Vanilla',
    price: '$10.99',
    desc: 'Creamy white chocolate shell infused with natural lavender and Madagascar vanilla.',
    badge: 'Spring Exclusive',
  },
];

const addons = [
  {
    name: 'The Signature Cocoa Bloom Mug',
    price: '$14.99',
    desc: 'Your perfect blooming companion. 16oz double-walled ceramic mug — matte-cream exterior, glossy chocolate-brown interior.',
    stripeLink: 'https://buy.stripe.com/dRm3cv0502E9dmccM98EM06',
  },
  {
    name: 'Seasonal Gift Box Sleeves',
    price: '$4.99',
    desc: 'Dress your gift box in festive elegance. Choose from Cozy Autumn Nights, Winter Wonderland, or Birthday Celebration.',
    stripeLink: 'https://buy.stripe.com/dRm3cv0502E9dmccM98EM06',
  },
  {
    name: 'Extra Bombs 4-Pack',
    price: '$19.99',
    desc: 'Add a 4-pack of our crowd-favorite Velvet Milk Chocolate bombs to stretch the magic even further.',
    stripeLink: 'https://buy.stripe.com/8x2dR90504Mhaa06nL8EM07',
  },
];

export default function Products() {
  return (
    <section className="section products-page">
      <div className="container">
        <h1 className="section-title">Our Cocoa Bombs</h1>
        <p className="section-subtitle">Individually hand-crafted from single-origin Belgian chocolate. Pick your favorites or let us surprise you with a subscription.</p>
        <div className="grid-3">
          {allProducts.map((p, i) => (
            <div key={i} className="product-item">
              {p.badge && <span className="product-badge">{p.badge}</span>}
              <h3 className="product-item-title">{p.name}</h3>
              <p className="product-item-price">{p.price}</p>
              <p className="product-item-desc">{p.desc}</p>
              <Link to="/subscription" className="btn btn-gold" style={{ width: '100%', justifyContent: 'center' }}>
                Add to Box
              </Link>
            </div>
          ))}
        </div>

        <h2 className="section-title" style={{ marginTop: '64px', fontSize: '1.875rem' }}>Premium Add-Ons</h2>
        <p className="section-subtitle">Elevate your cocoa experience</p>
        <div className="grid-3">
          {addons.map((a, i) => (
            <div key={i} className="product-item product-item-addon">
              <h3 className="product-item-title">{a.name}</h3>
              <p className="product-item-price">{a.price}</p>
              <p className="product-item-desc">{a.desc}</p>
              <a href={a.stripeLink} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }} target="_blank" rel="noopener noreferrer">
                Add to Order
              </a>
            </div>
          ))}
        </div>

        <div className="products-cta">
          <p>Want a curated selection every month with exclusive flavors? <Link to="/subscription">Subscribe now</Link> and save over 15% compared to one-time purchases!</p>
        </div>
      </div>
    </section>
  );
}