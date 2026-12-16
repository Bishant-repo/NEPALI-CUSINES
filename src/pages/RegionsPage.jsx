import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getDishBySlug, regions } from '../data/catalog';
import { NepalFoodMap } from '../components/NepalFoodMap';
import { DishMedia } from '../components/DishMedia';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

export function RegionsPage() {
  usePageMeta(
    'Regional Cuisines of Nepal',
    'Explore Nepal’s diverse culinary landscapes: Himalayan highlands, Mustang, Thakali, Kathmandu Valley & Mid-Hills, Eastern Kirat hills, Western hills, and Terai plains.'
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Culinary Geography · 7 Regions</span>
          <h1 className="section-title" style={{ marginTop: '0.6rem' }}>
            Regional Cuisines of Nepal
          </h1>
          <p className="section-lead">
            From sixty meters above sea level in the subtropical Terai to trans-Himalayan valleys above four thousand meters, altitude and community heritage weave an astonishing culinary tapestry.
          </p>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container">
          <NepalFoodMap initialSlug="himalayan" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem' }}>
            {regions.map((region, idx) => {
              const dishes = region.featuredDishes.map((s) => getDishBySlug(s)).filter(Boolean);
              const reverse = idx % 2 === 1;
              return (
                <Reveal key={region.slug}>
                  <article
                    id={region.slug}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                      gap: 'clamp(2rem, 4.5vw, 4rem)',
                      alignItems: 'center',
                      paddingTop: idx === 0 ? 0 : '4rem',
                      borderTop: idx === 0 ? 'none' : '1px solid var(--rule-strong)',
                    }}
                  >
                    <div style={{ order: reverse ? 2 : 1 }}>
                      <DishMedia
                        dish={{
                          image: region.image,
                          imageSmall: region.imageSmall,
                          name: region.name,
                          nepaliName: region.nepaliName,
                          alt: `${region.name} regional food culture`,
                        }}
                        aspect="4-3"
                      />
                    </div>

                    <div style={{ order: reverse ? 1 : 2 }}>
                      <span className="eyebrow">
                        0{idx + 1} · {region.belt} Belt · {region.elevation}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.9rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                        <h2 className="serif" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)' }}>
                          {region.name}
                        </h2>
                        <span className="devanagari" style={{ fontSize: '1.15rem', color: 'var(--terracotta)' }}>
                          {region.nepaliName}
                        </span>
                      </div>
                      <p className="serif" style={{ fontStyle: 'italic', fontSize: '1.22rem', color: 'var(--forest)', margin: '0.5rem 0 0' }}>
                        {region.tagline}
                      </p>
                      <p style={{ marginTop: '1rem', color: 'var(--ink-muted)', lineHeight: 1.78 }}>
                        {region.summary}
                      </p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: '1.15rem' }}>
                        {region.signatureIngredients.map((ing) => (
                          <span key={ing} className="tag-chip">{ing}</span>
                        ))}
                      </div>

                      <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--rule)', display: 'flex', flexWrap: 'wrap', gap: '0.85rem 1.5rem' }}>
                        {dishes.map((d) => (
                          <Link key={d.slug} to={`/dish/${d.slug}`} className="text-link">
                            {d.name} <ArrowRight size={14} />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
