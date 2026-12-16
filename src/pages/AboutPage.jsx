import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { allDishes, regions } from '../data/catalog';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About Nepal Food Explorer',
    'Our editorial mission to document Nepal’s diverse culinary heritage with cultural accuracy, original photography, and respect for regional communities.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Colophon & Editorial Manifesto</span>
          <h1 className="section-title" style={{ marginTop: '0.6rem' }}>
            About Nepal Food Explorer
          </h1>
          <p className="section-lead">
            A calm, independent digital publication celebrating the regional cuisines, native ingredients, seasonal rituals, and living kitchen heritage of Nepal.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div>
              <span className="eyebrow">Our Purpose</span>
              <h2 className="serif" style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', marginTop: '0.5rem' }}>
                More Than a Single Plate
              </h2>
              <p style={{ marginTop: '1rem', lineHeight: 1.82, color: 'var(--charcoal)' }}>
                Too often, Nepali food is reduced abroad to just two dishes—Dal Bhat and Momo. While both hold cherished places in daily life, Nepal&apos;s culinary identity is profoundly plural. Across more than a hundred ethnic and linguistic communities spanning the subtropical Terai plains, terraced mid-hills, historic Kathmandu Valley cities, and arid trans-Himalayan valleys, food tells an extraordinary story of adaptation, trade, ecology, and hospitality.
              </p>
              <p style={{ marginTop: '0.85rem', lineHeight: 1.82, color: 'var(--ink-muted)' }}>
                Nepal Food Explorer was designed in the spirit of an international print food magazine paired with an accessible cultural archive—documenting {allDishes.length} iconic dishes across {regions.length} culinary regions, entirely as a lightweight static publication with zero tracking, zero external runtime dependencies, and instant browser performance.
              </p>
            </div>

            <div id="editorial-principles" style={{ paddingTop: '2rem', borderTop: '1px solid var(--rule-strong)' }}>
              <span className="eyebrow">Editorial Principles</span>
              <h2 className="serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginTop: '0.5rem' }}>
                Authenticity & Cultural Stewardship
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                {[
                  {
                    title: 'Regional Diversity',
                    body: 'Giving equal reverence to Newar ceremonial feasts, Thakali trade-route hospitality, Himalayan Sherpa hearths, Eastern Kirat fermentation, Western hill simplicity, and Tharu/Maithili Terai traditions.',
                  },
                  {
                    title: 'Accurate Nomenclature',
                    body: 'Preserving authentic Nepali and Nepal Bhasa dish names in both Devanagari script and natural romanization without distorting cultural origins.',
                  },
                  {
                    title: 'Original Visual Craft',
                    body: 'Combining bespoke editorial food photography in authentic brass, clay, and sal-leaf vessels with museum-style archival culinary plates.',
                  },
                ].map((card) => (
                  <div key={card.title} style={{ padding: '1.35rem', border: '1px solid var(--rule)', backgroundColor: 'var(--ivory-soft)' }}>
                    <h3 className="serif" style={{ fontSize: '1.45rem', color: 'var(--forest)' }}>{card.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: '0.5rem', lineHeight: 1.65 }}>
                      {card.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div id="contact" style={{ paddingTop: '2rem', borderTop: '1px solid var(--rule-strong)' }}>
              <span className="eyebrow">Credits & Technical Edition</span>
              <h2 className="serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', marginTop: '0.5rem' }}>
                Static Archive Architecture
              </h2>
              <p style={{ marginTop: '0.9rem', lineHeight: 1.8, color: 'var(--ink-muted)' }}>
                Built as a 100% static web application deployed cleanly on Cloudflare Pages. All culinary essays, regional data, recipes, and quizzes are bundled locally in JSON; bookmarks and recipe checklists stay privately on your device using LocalStorage.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.75rem' }}>
                <Link to="/explore" className="btn btn--forest">
                  Explore the Dish Archive <ArrowRight size={15} />
                </Link>
                <Link to="/regions" className="btn btn--outline">
                  Inspect the Nepal Food Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
