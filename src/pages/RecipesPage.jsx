import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, Users } from 'lucide-react';
import { allDishes, categories } from '../data/catalog';
import { DishMedia } from '../components/DishMedia';
import { usePreferences } from '../context/PreferencesContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function RecipesPage() {
  usePageMeta(
    'Traditional Nepali Recipes',
    'Browse authentic Nepali recipes with prep times, interactive ingredient checklists, and traditional step-by-step preparation methods.'
  );

  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [selectedSlug, setSelectedSlug] = useState(allDishes[0].slug);

  const { isIngredientChecked, toggleIngredientCheck } = usePreferences();

  const filtered = useMemo(() => {
    return allDishes.filter((d) => {
      if (category !== 'All') {
        const cats = d.categories || [d.category];
        if (!cats.includes(category)) return false;
      }
      if (difficulty !== 'All' && d.difficulty !== difficulty) return false;
      return true;
    });
  }, [category, difficulty]);

  const activeRecipe = filtered.find((d) => d.slug === selectedSlug) || filtered[0] || allDishes[0];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Kitchen Ledger · {allDishes.length} Recipes</span>
          <h1 className="section-title" style={{ marginTop: '0.6rem' }}>
            Traditional Nepali Recipes
          </h1>
          <p className="section-lead">
            Authentic home methods anchored in restraint, whole spices, and slow heat. Choose a recipe from the ledger to follow ingredients and traditional preparation steps interactively.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills">
              <button
                type="button"
                className={`filter-pill ${category === 'All' ? 'is-active' : ''}`}
                onClick={() => setCategory('All')}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`filter-pill ${category === c.id ? 'is-active' : ''}`}
                  onClick={() => setCategory(c.id)}
                >
                  {c.title}
                </button>
              ))}
            </div>

            <select
              className="editorial-select"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              aria-label="Filter by craft level"
            >
              <option value="All">All Craft Levels</option>
              <option value="Everyday">Everyday</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Traditional Craft">Traditional Craft</option>
              <option value="Artisanal">Artisanal</option>
              <option value="Elaborate">Elaborate</option>
            </select>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.15fr)',
              gap: 'clamp(1.75rem, 4vw, 3.5rem)',
              alignItems: 'start',
            }}
            className="recipes-layout"
          >
            {/* Left Index List */}
            <div style={{ borderTop: '1px solid var(--rule-strong)', maxHeight: '78vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {filtered.map((dish) => {
                const isSelected = dish.slug === activeRecipe.slug;
                return (
                  <button
                    key={dish.slug}
                    type="button"
                    onClick={() => setSelectedSlug(dish.slug)}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      backgroundColor: isSelected ? 'var(--forest)' : 'transparent',
                      color: isSelected ? 'var(--ivory)' : 'var(--charcoal)',
                      border: 'none',
                      borderBottom: '1px solid var(--rule)',
                      padding: '1rem 1rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      transition: 'background-color 0.25s ease',
                    }}
                  >
                    <div>
                      <div className="serif" style={{ fontSize: '1.35rem', lineHeight: 1.15 }}>{dish.name}</div>
                      <div style={{ fontSize: '0.76rem', opacity: 0.72, marginTop: '0.2rem' }}>
                        {dish.category} · {dish.cookTime} · {dish.difficulty}
                      </div>
                    </div>
                    <span className="devanagari" style={{ fontSize: '0.92rem', color: isSelected ? 'var(--beige)' : 'var(--terracotta)' }}>
                      {dish.nepaliName}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Active Recipe Sheet */}
            {activeRecipe && (
              <article style={{ border: '1px solid var(--rule-strong)', backgroundColor: 'var(--ivory)', padding: 'clamp(1.5rem, 3.5vw, 2.75rem)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1.5rem', alignItems: 'center' }}>
                  <DishMedia dish={activeRecipe} aspect="4-3" showFavorite />
                  <div>
                    <span className="eyebrow">{activeRecipe.category} · {activeRecipe.difficulty}</span>
                    <h2 className="serif" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', marginTop: '0.35rem' }}>
                      {activeRecipe.name}
                    </h2>
                    <div className="devanagari" style={{ color: 'var(--terracotta)', fontSize: '1.05rem', marginTop: '0.2rem' }}>
                      {activeRecipe.nepaliName}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1rem', fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={14} /> Prep: {activeRecipe.prepTime}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={14} /> Cook: {activeRecipe.cookTime}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Users size={14} /> Serves {activeRecipe.servings}
                      </span>
                    </div>
                    <div style={{ marginTop: '1.1rem' }}>
                      <Link to={`/dish/${activeRecipe.slug}`} className="text-link">
                        Full Cultural Monograph <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--rule)' }}>
                  <h3 className="serif" style={{ fontSize: '1.7rem' }}>Ingredients Checklist</h3>
                  <ul className="ingredient-checklist">
                    {activeRecipe.ingredients.map((item, idx) => {
                      const checked = isIngredientChecked(activeRecipe.slug, idx);
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            className={`ingredient-check-btn ${checked ? 'is-checked' : ''}`}
                            onClick={() => toggleIngredientCheck(activeRecipe.slug, idx)}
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
                </div>

                <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--rule)' }}>
                  <h3 className="serif" style={{ fontSize: '1.7rem' }}>Preparation</h3>
                  <ol className="method-steps">
                    {activeRecipe.preparationMethod.map((step, idx) => (
                      <li key={idx}>
                        <p style={{ margin: 0, lineHeight: 1.75 }}>{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .recipes-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
