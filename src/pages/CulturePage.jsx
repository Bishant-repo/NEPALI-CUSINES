import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { festivals, getDishBySlug, ingredients, stories } from '../data/catalog';
import { DishMedia } from '../components/DishMedia';
import { CulturalQuiz } from '../components/CulturalQuiz';
import { StoryModal } from '../components/StoryModal';
import { Reveal } from '../components/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

export function CulturePage() {
  usePageMeta(
    'Food Culture, Festivals & Ingredients',
    'Discover Nepal’s seasonal festival food calendar, native Himalayan pantry ingredients, editorial food essays, and culinary heritage quiz.'
  );

  const [activeStory, setActiveStory] = useState(null);
  const [selectedIngredientSlug, setSelectedIngredientSlug] = useState(ingredients[0].slug);

  const activeIngredient =
    ingredients.find((item) => item.slug === selectedIngredientSlug) || ingredients[0];

  const ingredientDishes = (activeIngredient.relatedDishes || [])
    .map((s) => getDishBySlug(s))
    .filter(Boolean);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Heritage · Festivals · Pantry · Essays</span>
          <h1 className="section-title" style={{ marginTop: '0.6rem' }}>
            Nepali Food Culture
          </h1>
          <p className="section-lead">
            Food in Nepal is inseparable from the monsoon calendar, ancestral fermentation craft, and community feasting. Explore seasonal festivals, native ingredients, essays, and test your knowledge.
          </p>
        </div>
      </section>

      {/* Festivals Calendar */}
      <section className="section" id="festivals">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">01</span> Festival Tables
                </span>
                <h2 className="section-title">Flavours of the Festivals</h2>
              </div>
            </div>
          </Reveal>

          <div className="catalog-grid">
            {festivals.map((fest, idx) => (
              <Reveal key={fest.slug} delay={0.05 * idx}>
                <article style={{ border: '1px solid var(--rule)', backgroundColor: 'var(--ivory)', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <DishMedia
                    dish={{
                      image: fest.image,
                      imageSmall: fest.imageSmall,
                      name: fest.name,
                      nepaliName: fest.nepaliName,
                      alt: `${fest.name} festival culinary spread`,
                    }}
                    aspect="16-10"
                  />
                  <div style={{ padding: '1.4rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <span className="eyebrow" style={{ fontSize: '0.68rem' }}>{fest.season}</span>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.35rem' }}>
                      <h3 className="serif" style={{ fontSize: '1.7rem' }}>{fest.name}</h3>
                      <span className="devanagari" style={{ color: 'var(--terracotta)', fontSize: '0.94rem' }}>
                        {fest.nepaliName}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: '0.65rem', lineHeight: 1.66, flex: 1 }}>
                      {fest.description}
                    </p>
                    <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--rule)', display: 'flex', flexWrap: 'wrap', gap: '0.6rem 1.1rem' }}>
                      {fest.signatureFoods.map((sf) => (
                        <Link key={sf.slug} to={`/dish/${sf.slug}`} className="text-link" style={{ fontSize: '0.74rem' }}>
                          {sf.name} <ArrowRight size={12} />
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Native Ingredients Explorer */}
      <section className="section section--beige section--bordered" id="ingredients">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">02</span> Interactive Pantry Explorer
                </span>
                <h2 className="section-title">Ingredients of Nepal</h2>
                <p className="section-lead">
                  Select an ingredient to inspect its botanical identity, regional elevation, tasting profile, and the traditional dishes built around it.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="filter-pills" style={{ marginBottom: '2rem' }}>
            {ingredients.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`filter-pill ${item.slug === activeIngredient.slug ? 'is-active' : ''}`}
                onClick={() => setSelectedIngredientSlug(item.slug)}
              >
                {item.name} · {item.nepaliName}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: 'clamp(2rem, 4.5vw, 4rem)',
              alignItems: 'center',
              backgroundColor: 'var(--ivory)',
              border: '1px solid var(--rule-strong)',
              padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
            }}
          >
            <DishMedia
              dish={{
                image: activeIngredient.image,
                imageSmall: activeIngredient.imageSmall,
                name: activeIngredient.name,
                nepaliName: activeIngredient.nepaliName,
                category: 'Native Pantry',
                plateNumber: 'P',
                plateVariant: activeIngredient.plateVariant,
                alt: `${activeIngredient.name} native Nepali ingredient`,
              }}
              aspect="4-3"
            />

            <div>
              <span className="eyebrow">{activeIngredient.region}</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.85rem', marginTop: '0.45rem', flexWrap: 'wrap' }}>
                <h3 className="serif" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)' }}>
                  {activeIngredient.name}
                </h3>
                <span className="devanagari" style={{ fontSize: '1.2rem', color: 'var(--terracotta)' }}>
                  {activeIngredient.nepaliName}
                </span>
              </div>
              <div className="serif" style={{ fontStyle: 'italic', color: 'var(--forest)', fontSize: '1.15rem', marginTop: '0.2rem' }}>
                {activeIngredient.scientificOrLocal}
              </div>

              <p style={{ marginTop: '1rem', lineHeight: 1.75, color: 'var(--charcoal)' }}>
                {activeIngredient.description}
              </p>

              <div style={{ marginTop: '1.1rem', padding: '1rem', backgroundColor: 'var(--ivory-soft)', borderLeft: '2px solid var(--terracotta)' }}>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--terracotta)' }}>
                  Tasting Notes & Kitchen Use
                </div>
                <p style={{ margin: '0.4rem 0 0', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                  <strong>Flavour:</strong> {activeIngredient.tastingNotes}
                </p>
                <p style={{ margin: '0.35rem 0 0', fontSize: '0.92rem', color: 'var(--ink-muted)' }}>
                  <strong>Traditional Use:</strong> {activeIngredient.culinaryUses}
                </p>
              </div>

              <div style={{ marginTop: '1.35rem', display: 'flex', flexWrap: 'wrap', gap: '0.8rem 1.4rem' }}>
                {ingredientDishes.map((d) => (
                  <Link key={d.slug} to={`/dish/${d.slug}`} className="text-link">
                    {d.name} <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Essays */}
      <section className="section section--bordered" id="stories">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">03</span> Editorial Dispatches
                </span>
                <h2 className="section-title">Stories Behind the Food</h2>
              </div>
            </div>
          </Reveal>

          <div className="stories-grid">
            {stories.map((story) => (
              <article key={story.slug} className="story-card editorial-hover">
                <button
                  type="button"
                  onClick={() => setActiveStory(story)}
                  style={{ padding: 0, border: 'none', background: 'transparent', width: '100%' }}
                >
                  <DishMedia
                    dish={{
                      image: story.image,
                      imageSmall: story.imageSmall,
                      name: story.title,
                      nepaliName: story.nepaliSubtitle,
                      category: story.category,
                      plateNumber: 'E',
                      alt: story.title,
                    }}
                    aspect="4-3"
                  />
                </button>
                <div>
                  <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
                    {story.category} · {story.readTime}
                  </span>
                  <h3 className="serif" style={{ fontSize: '1.65rem', marginTop: '0.35rem' }}>
                    <button
                      type="button"
                      onClick={() => setActiveStory(story)}
                      style={{ textAlign: 'left', background: 'transparent', border: 'none', padding: 0, font: 'inherit', color: 'inherit' }}
                    >
                      {story.title}
                    </button>
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: '0.55rem', lineHeight: 1.65 }}>
                    {story.excerpt}
                  </p>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => setActiveStory(story)}
                    style={{ background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', marginTop: '0.4rem' }}
                  >
                    Read Full Essay <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Culinary Heritage Quiz */}
      <section className="section section--ivory-soft section--bordered" id="quiz">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">04</span> Interactive Test
                </span>
                <h2 className="section-title">Nepali Culinary Heritage Quiz</h2>
                <p className="section-lead">
                  Test your knowledge of Nepal’s native herbs, fermentation methods, regional feasts, and festival traditions. Your personal best score is saved locally in your browser.
                </p>
              </div>
            </div>
          </Reveal>

          <CulturalQuiz />
        </div>
      </section>

      <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />
    </>
  );
}
