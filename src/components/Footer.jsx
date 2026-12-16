import { Link } from 'react-router-dom';
import { allDishes, categories } from '../data/catalog';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark">
              <span className="brand-mark__title" style={{ fontSize: '1.75rem' }}>
                Nepal Food Explorer
              </span>
              <span className="brand-mark__sub" style={{ fontSize: '0.9rem', color: 'var(--beige)', marginTop: '0.35rem' }}>
                नेपालको खाद्य संस्कृति र परम्पराको डिजिटल संग्रह
              </span>
            </div>
            <p style={{ marginTop: '1.25rem', maxWidth: '38ch', fontSize: '0.92rem', color: 'rgba(246,241,232,0.74)', lineHeight: 1.7 }}>
              An editorial archive dedicated to the regional dishes, native mountain ingredients, seasonal festivals, and living kitchen traditions across the Himalayas, Mid-Hills, Kathmandu Valley, and Terai plains of Nepal.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Explore Food</h3>
            <ul className="footer-links">
              <li><Link to="/explore">All {allDishes.length} Dishes</Link></li>
              <li><Link to="/regions">Regional Food Map</Link></li>
              <li><Link to="/culture">Festivals & Ingredients</Link></li>
              <li><Link to="/recipes">Traditional Recipes</Link></li>
              <li><Link to="/culture#quiz">Culinary Heritage Quiz</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Food Categories</h3>
            <ul className="footer-links">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/explore?category=${encodeURIComponent(cat.id)}`}>{cat.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Publication & Credits</h3>
            <ul className="footer-links">
              <li><Link to="/about">About the Archive</Link></li>
              <li><Link to="/about#editorial-principles">Cultural Accuracy Note</Link></li>
              <li><Link to="/about#contact">Contact & Contributions</Link></li>
              <li style={{ color: 'rgba(246,241,232,0.58)', fontSize: '0.84rem', marginTop: '0.5rem' }}>
                100% Static Edition · Built for Cloudflare Pages
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Nepal Food Explorer · Crafted with respect for Nepal&apos;s diverse communities.</span>
          <span className="devanagari" style={{ color: 'var(--beige)' }}>अतिथि देवो भव: · स्वाद र आतिथ्यता</span>
        </div>

        <div
          style={{
            marginTop: '1.35rem',
            paddingTop: '1.15rem',
            borderTop: '1px solid rgba(246, 241, 232, 0.1)',
            textAlign: 'center',
            fontSize: '0.78rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'var(--beige)',
          }}
        >
          Proudly designed and developed by{' '}
          <strong style={{ color: 'var(--ivory)', fontWeight: 600, letterSpacing: '0.18em' }}>
            VAYU TECHNOLOGY LABS
          </strong>
        </div>
      </div>
    </footer>
  );
}
