import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bookmark, Check, Expand, RotateCcw, X } from 'lucide-react';
import { getDishBySlug, getRelatedDishes, ingredients as pantryList } from '../data/catalog';
import { DishMedia } from '../components/DishMedia';
import { usePreferences } from '../context/PreferencesContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function DishDetailPage() {
  const { slug } = useParams();
  const dish = getDishBySlug(slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const {
    isFavorite,
    toggleFavorite,
    isIngredientChecked,
    toggleIngredientCheck,
    clearDishChecklist,
  } = usePreferences();

  usePageMeta(
    dish ? `${dish.name} (${dish.nepaliName})` : 'Dish Not Found',
    dish ? dish.shortIntro : 'Explore traditional Nepali culinary monographs.'
  );

  if (!dish) {
    return (
      <section className="page-hero" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="container">
          <span className="eyebrow">Archive Notice</span>
          <h1 className="section-title">Dish Not Found</h1>
          <p className="section-lead">
            The requested dish could not be found in our archive. Return to the full Nepali culinary catalog to continue exploring.
          </p>
          <Link to="/explore" className="btn btn--forest" style={{ marginTop: '1.75rem' }}>
            <ArrowLeft size={15} /> Back to Explore Foods
          </Link>
        </div>
      </section>
    );
  }

  const saved = isFavorite(dish.slug);
  const relatedDishes = getRelatedDishes(dish);
  const keyPantry = (dish.keyIngredients || [])
    .map((key) => pantryList.find((item) => item.slug === key))
    .filter(Boolean);

  return (
    <>
      <section className="detail-hero">
        <div className="container">
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/explore" className="text-link">
              <ArrowLeft size={14} /> Back to Explore Foods
            </Link>
            <span style={{ fontSize: '0.76rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-subtle)' }}>
              Archive Plate {dish.plateNumber} · {dish.category}
            </span>
          </div>

          <div className="detail-hero__grid">
            <div>
              <span className="eyebrow">{dish.region}</span>
              <h1 className="section-title" style={{ fontSize: 'clamp(2.6rem, 5.2vw, 4.4rem)', marginTop: '0.5rem' }}>
                {dish.name}
              </h1>
              <div className="devanagari" style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)', color: 'var(--terracotta)', marginTop: '0.4rem' }}>
                {dish.nepaliName}
              </div>
              <p className="section-lead" style={{ marginTop: '1.25rem', color: 'var(--charcoal)' }}>
                {dish.shortIntro}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
                <button
                  type="button"
                  id="detail-save-btn"
                  className={`btn ${saved ? 'btn--primary' : 'btn--forest'}`}
                  onClick={() => toggleFavorite(dish.slug)}
                >
                  <Bookmark size={15} fill={saved ? 'currentColor' : 'none'} />
                  {saved ? 'Saved in Favorites' : 'Save to Favorites'}
                </button>
                <a href="#traditional-preparation" className="btn btn--outline">
                  Jump to Preparation
                </a>
              </div>

              <div className="detail-facts-bar">
                <div className="detail-fact-cell">
                  <span className="detail-fact-cell__label">Prep Time</span>
                  <span className="detail-fact-cell__val">{dish.prepTime}</span>
                </div>
                <div className="detail-fact-cell">
                  <span className="detail-fact-cell__label">Cook Time</span>
                  <span className="detail-fact-cell__val">{dish.cookTime}</span>
                </div>
                <div className="detail-fact-cell">
                  <span className="detail-fact-cell__label">Servings</span>
                  <span className="detail-fact-cell__val">{dish.servings}</span>
                </div>
                <div className="detail-fact-cell">
                  <span className="detail-fact-cell__label">Craft Level</span>
                  <span className="detail-fact-cell__val">{dish.difficulty}</span>
                </div>
              </div>
            </div>

            <div>
              <div style={{ position: 'relative' }}>
                <DishMedia
                  dish={dish}
                  aspect={dish.aspect === 'portrait' ? '3-4' : '4-3'}
                  priority
                  onClick={dish.image ? () => setLightboxOpen(true) : undefined}
                />
                {dish.image && (
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Inspect full photograph"
                    style={{
                      position: 'absolute',
                      bottom: '0.85rem',
                      right: '0.85rem',
                      padding: '0.45rem 0.7rem',
                      border: '1px solid rgba(246,241,232,0.45)',
                      backgroundColor: 'rgba(25, 43, 35, 0.72)',
                      color: 'var(--ivory)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                    }}
                  >
                    <Expand size={13} /> Inspect
                  </button>
                )}
              </div>
              <div className="editorial-caption">
                <span>{dish.photoCaption}</span>
                <span style={{ whiteSpace: 'nowrap' }}>{dish.dietary}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural & Regional Context */}
      <section className="section section--ivory-soft">
        <div className="container">
          <div className="detail-article-grid">
            <div>
              <span className="eyebrow">Cultural & Historical Background</span>
              <h2 className="serif" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', marginTop: '0.5rem' }}>
                Origin & Culinary Context
              </h2>
              <p style={{ marginTop: '1.15rem', lineHeight: 1.8, color: 'var(--charcoal)' }}>
                {dish.culturalBackground}
              </p>

              <div style={{ marginTop: '1.75rem', padding: '1.4rem', border: '1px solid var(--rule-strong)', backgroundColor: 'var(--ivory)' }}>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--terracotta)' }}>
                  Region of Association
                </div>
                <p style={{ margin: '0.45rem 0 0', fontSize: '0.95rem', color: 'var(--charcoal)', lineHeight: 1.65 }}>
                  {dish.regionOfOrigin}
                </p>
                <div style={{ marginTop: '0.9rem' }}>
                  <Link to="/regions" className="text-link">
                    View on Nepal Regional Map <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {dish.festivalConnections && (
                <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--rule)' }}>
                  <span className="eyebrow">Festival & Ritual Connection</span>
                  <p style={{ margin: '0.6rem 0 0', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
                    {dish.festivalConnections}
                  </p>
                </div>
              )}

              <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--rule)' }}>
                <span className="eyebrow">Serving Suggestions</span>
                <p style={{ margin: '0.6rem 0 0', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
                  {dish.servingSuggestions}
                </p>
              </div>

              {dish.interestingFacts && dish.interestingFacts.length > 0 && (
                <div>
                  <span className="eyebrow">Archival Notes & Cultural Facts</span>
                  <ul style={{ margin: '0.85rem 0 0', paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', color: 'var(--ink-muted)', lineHeight: 1.7 }}>
                    {dish.interestingFacts.map((fact, idx) => (
                      <li key={idx}>{fact}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients & Traditional Preparation */}
      <section className="section section--bordered" id="traditional-preparation">
        <div className="container">
          <div className="detail-article-grid">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem' }}>
                <div>
                  <span className="eyebrow">Interactive Pantry List</span>
                  <h2 className="serif" style={{ fontSize: '2.2rem', marginTop: '0.35rem' }}>
                    Ingredients
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => clearDishChecklist(dish.slug)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--ink-subtle)', fontSize: '0.76rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <RotateCcw size={13} /> Reset
                </button>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-subtle)', marginTop: '0.4rem' }}>
                Tap items to tick them off as you prepare (saved locally in your browser).
              </p>

              <ul className="ingredient-checklist">
                {dish.ingredients.map((item, idx) => {
                  const checked = isIngredientChecked(dish.slug, idx);
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        className={`ingredient-check-btn ${checked ? 'is-checked' : ''}`}
                        onClick={() => toggleIngredientCheck(dish.slug, idx)}
                      >
                        <span className="check-box" aria-hidden="true">
                          {checked && <Check size={12} strokeWidth={2.5} />}
                        </span>
                        <span>{item}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {keyPantry.length > 0 && (
                <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid var(--rule)' }}>
                  <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-subtle)', marginBottom: '0.65rem' }}>
                    Native Nepali Ingredients Featured
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {keyPantry.map((p) => (
                      <Link key={p.slug} to="/culture#ingredients" className="tag-chip">
                        {p.name} · <span className="devanagari">{p.nepaliName}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <span className="eyebrow">Step-by-Step Craft</span>
              <h2 className="serif" style={{ fontSize: '2.2rem', marginTop: '0.35rem' }}>
                Traditional Preparation Method
              </h2>
              <ol className="method-steps">
                {dish.preparationMethod.map((step, idx) => (
                  <li key={idx}>
                    <p style={{ margin: 0, lineHeight: 1.78, color: 'var(--charcoal)' }}>{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Related Dishes */}
      {relatedDishes.length > 0 && (
        <section className="section section--beige section--bordered">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="eyebrow">Continue Exploring</span>
                <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)' }}>
                  Related Nepali Dishes
                </h2>
              </div>
              <Link to="/explore" className="text-link">
                Full Dish Archive <ArrowRight size={14} />
              </Link>
            </div>

            <div className="catalog-grid">
              {relatedDishes.slice(0, 3).map((rel) => (
                <article key={rel.slug} className="dish-editorial-card editorial-hover">
                  <Link to={`/dish/${rel.slug}`}>
                    <DishMedia dish={rel} aspect="4-3" showFavorite />
                  </Link>
                  <div className="dish-editorial-card__body">
                    <div className="dish-editorial-card__meta">
                      <span>{rel.category}</span>
                      <span>{rel.region.split('(')[0].trim()}</span>
                    </div>
                    <div className="dish-editorial-card__title-row">
                      <Link to={`/dish/${rel.slug}`}>
                        <h3 className="dish-editorial-card__title">{rel.name}</h3>
                      </Link>
                      <span className="dish-editorial-card__nepali">{rel.nepaliName}</span>
                    </div>
                    <p className="dish-editorial-card__desc">{rel.shortIntro}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal for Photography Inspection */}
      {lightboxOpen && dish.image && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${dish.name} full photograph`}
          style={{ alignItems: 'center' }}
          onClick={() => setLightboxOpen(false)}
        >
          <div style={{ maxWidth: '1040px', width: '100%', position: 'relative' }} onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close photograph"
              style={{
                position: 'absolute',
                top: '-2.75rem',
                right: 0,
                background: 'transparent',
                border: '1px solid rgba(246,241,232,0.5)',
                color: 'var(--ivory)',
                padding: '0.4rem 0.75rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.78rem',
              }}
            >
              <X size={15} /> Close
            </button>
            <img
              src={dish.image}
              alt={dish.alt}
              style={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', backgroundColor: 'var(--forest-deep)' }}
            />
            <p style={{ color: 'var(--beige)', fontSize: '0.88rem', marginTop: '0.85rem', textAlign: 'center' }}>
              {dish.name} ({dish.nepaliName}) — {dish.photoCaption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
