import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Shuffle, Sparkles } from 'lucide-react';
import {
  allDishes,
  categories,
  festivals,
  getDishBySlug,
  ingredients,
  stories,
} from '../data/catalog';
import { DishMedia } from '../components/DishMedia';
import { NepalFoodMap } from '../components/NepalFoodMap';
import { Reveal } from '../components/Reveal';
import { StoryModal } from '../components/StoryModal';

const HERO_EASE = [0.22, 1, 0.36, 1];

export function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [activeFestivalIdx, setActiveFestivalIdx] = useState(0);
  const [randomDish, setRandomDish] = useState(() => getDishBySlug('kwati') || allDishes[0]);
  const [activeStory, setActiveStory] = useState(null);

  const activeCategory = categories[activeCategoryIdx];
  const activeFestival = festivals[activeFestivalIdx];

  // Curated photography-forward popular dishes
  const leadPopular = getDishBySlug('dal-bhat-tarkari');
  const sidePopularTop = getDishBySlug('thakali-khana');
  const sidePopularBottom = getDishBySlug('sel-roti');
  const lowerPopular = [
    getDishBySlug('dhido-gundruk'),
    getDishBySlug('sekuwa'),
    getDishBySlug('sukuti'),
  ].filter(Boolean);

  // Curated Newari editorial showcase
  const newariLead = getDishBySlug('samay-baji');
  const newariMosaic = [
    getDishBySlug('yomari'),
    getDishBySlug('bara'),
    getDishBySlug('choila'),
    getDishBySlug('chatamari'),
  ].filter(Boolean);

  const drawRandomDish = () => {
    const pool = allDishes.filter((d) => d.slug !== randomDish.slug);
    const next = pool[Math.floor(Math.random() * pool.length)];
    if (next) setRandomDish(next);
  };

  return (
    <>
      {/* 1. CINEMATIC HERO */}
      <section className="hero" ref={heroRef} aria-label="Introduction">
        <motion.div className="hero__media" style={{ y: heroParallaxY }}>
          <img
            src="/images/hero-nepali-feast.webp"
            srcSet="/images/hero-nepali-feast-640.webp 640w, /images/hero-nepali-feast.webp 1344w"
            sizes="100vw"
            alt="Traditional Nepali feast spread across a rustic wooden table with brass thalis, black lentil dal, steamed rice, saag, charred sekuwa skewers, sel roti rings, and terracotta cups of masala chiya"
            className="hero__image"
            fetchPriority="high"
          />
        </motion.div>
        <div className="hero__scrim" />

        <div className="container hero__content">
          <div className="hero__grid">
            <div>
              <motion.div
                className="hero__kicker"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12, ease: HERO_EASE }}
              >
                <span className="hero__kicker-line" />
                <span>Editorial Archive · Issue 01</span>
              </motion.div>

              <motion.h1
                className="hero__title"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.24, ease: HERO_EASE }}
              >
                Discover the Flavours of Nepal.
              </motion.h1>

              <motion.p
                className="hero__subtitle"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.4, ease: HERO_EASE }}
              >
                From the mountains to the plains, explore the stories, traditions and flavours behind Nepal&apos;s extraordinary food culture.
              </motion.p>

              <motion.div
                className="hero__actions"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.56, ease: HERO_EASE }}
              >
                <Link to="/explore" className="btn btn--primary" id="hero-explore-btn">
                  Explore Nepali Foods <ArrowRight size={15} />
                </Link>
                <Link to="/culture" className="btn btn--outline-light" id="hero-heritage-btn">
                  Discover Our Food Heritage
                </Link>
              </motion.div>
            </div>

            <motion.aside
              className="hero__aside"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.65, ease: HERO_EASE }}
            >
              <div className="hero__aside-nepali">नेपालको स्वाद, परम्परा र संस्कृति</div>
              <p className="hero__aside-note">
                Documenting {allDishes.length} iconic dishes across seven culinary landscapes—from rain-shadow Mustang buckwheat and Newar harvest feasts to Terai steamed dumplings.
              </p>
              <div className="hero__aside-meta">
                <span>7 Regions</span>
                <span>{festivals.length} Festivals</span>
                <span>{allDishes.length} Dishes</span>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* 2. DISCOVER NEPALI CUISINE */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">01</span> Discover Nepali Cuisine
                </span>
                <h2 className="section-title">Five Pillars of the Nepali Table</h2>
                <p className="section-lead">
                  Nepali food is never a single uniform cuisine. It moves effortlessly between everyday mountain hearths, sacred Newar courtyards, and vibrant street-corner carts.
                </p>
              </div>
              <Link to="/explore" className="text-link">
                View Complete Index <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="discover-split">
            <div className="category-index">
              {categories.map((cat, idx) => {
                const isActive = idx === activeCategoryIdx;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`category-row ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => setActiveCategoryIdx(idx)}
                    onFocus={() => setActiveCategoryIdx(idx)}
                    onClick={() => setActiveCategoryIdx(idx)}
                  >
                    <span className="category-row__num">0{idx + 1}</span>
                    <div>
                      <span className="category-row__title">{cat.title}</span>
                      <span className="category-row__nepali">{cat.nepali}</span>
                    </div>
                    <ArrowUpRight
                      size={18}
                      style={{
                        color: isActive ? 'var(--terracotta)' : 'var(--ink-subtle)',
                        transition: 'color 0.25s ease',
                      }}
                    />
                    <p className="category-row__blurb">{cat.blurb}</p>
                  </button>
                );
              })}
            </div>

            <div className="discover-preview editorial-hover">
              <Link to={`/explore?category=${encodeURIComponent(activeCategory.id)}`}>
                <DishMedia
                  dish={{
                    image: activeCategory.image,
                    imageSmall: activeCategory.imageSmall,
                    name: activeCategory.title,
                    nepaliName: activeCategory.nepali,
                    alt: `${activeCategory.title} — ${activeCategory.blurb}`,
                  }}
                  aspect="4-3"
                />
              </Link>
              <div className="discover-preview__meta">
                <div>
                  <span className="devanagari" style={{ color: 'var(--terracotta)', fontSize: '0.96rem' }}>
                    {activeCategory.nepali}
                  </span>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: '0.2rem' }}>
                    {activeCategory.blurb}
                  </div>
                </div>
                <Link
                  to={`/explore?category=${encodeURIComponent(activeCategory.id)}`}
                  className="btn btn--outline"
                  style={{ flexShrink: 0 }}
                >
                  Explore <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR DISHES */}
      <section className="section section--ivory-soft section--bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">02</span> Popular Dishes
                </span>
                <h2 className="section-title">Essential Dishes of Nepal</h2>
                <p className="section-lead">
                  An editorial selection of the iconic plates that anchor daily life, mountain hospitality, and festive reunions across the country.
                </p>
              </div>
              <Link to="/explore" className="text-link">
                Browse All {allDishes.length} Dishes <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="popular-spread">
            {leadPopular && (
              <Reveal className="popular-lead">
                <article className="dish-editorial-card editorial-hover">
                  <Link to={`/dish/${leadPopular.slug}`}>
                    <DishMedia dish={leadPopular} aspect="4-3" showFavorite />
                  </Link>
                  <div className="dish-editorial-card__body">
                    <div className="dish-editorial-card__meta">
                      <span>{leadPopular.category}</span>
                      <span>{leadPopular.region}</span>
                    </div>
                    <div className="dish-editorial-card__title-row">
                      <Link to={`/dish/${leadPopular.slug}`}>
                        <h3 className="dish-editorial-card__title" style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}>
                          {leadPopular.name}
                        </h3>
                      </Link>
                      <span className="dish-editorial-card__nepali" style={{ fontSize: '1.1rem' }}>
                        {leadPopular.nepaliName}
                      </span>
                    </div>
                    <p className="dish-editorial-card__desc" style={{ maxWidth: '58ch', fontSize: '0.98rem' }}>
                      {leadPopular.shortIntro}
                    </p>
                    <div style={{ marginTop: '1.1rem' }}>
                      <Link to={`/dish/${leadPopular.slug}`} className="text-link">
                        Read Dish Monograph <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            <div className="popular-side">
              {[sidePopularTop, sidePopularBottom].filter(Boolean).map((dish, idx) => (
                <Reveal key={dish.slug} delay={0.12 * (idx + 1)}>
                  <article className="dish-editorial-card editorial-hover">
                    <Link to={`/dish/${dish.slug}`}>
                      <DishMedia dish={dish} aspect="16-10" showFavorite />
                    </Link>
                    <div className="dish-editorial-card__body">
                      <div className="dish-editorial-card__meta">
                        <span>{dish.category}</span>
                        <span>{dish.region}</span>
                      </div>
                      <div className="dish-editorial-card__title-row">
                        <Link to={`/dish/${dish.slug}`}>
                          <h3 className="dish-editorial-card__title">{dish.name}</h3>
                        </Link>
                        <span className="dish-editorial-card__nepali">{dish.nepaliName}</span>
                      </div>
                      <p className="dish-editorial-card__desc">{dish.shortIntro}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {lowerPopular.map((dish, idx) => (
              <Reveal key={dish.slug} delay={0.08 * idx} className="popular-row">
                <article className="dish-editorial-card editorial-hover">
                  <Link to={`/dish/${dish.slug}`}>
                    <DishMedia dish={dish} aspect="4-3" showFavorite />
                  </Link>
                  <div className="dish-editorial-card__body">
                    <div className="dish-editorial-card__meta">
                      <span>{dish.category}</span>
                      <span>{dish.region.split('(')[0].trim()}</span>
                    </div>
                    <div className="dish-editorial-card__title-row">
                      <Link to={`/dish/${dish.slug}`}>
                        <h3 className="dish-editorial-card__title">{dish.name}</h3>
                      </Link>
                      <span className="dish-editorial-card__nepali">{dish.nepaliName}</span>
                    </div>
                    <p className="dish-editorial-card__desc">{dish.shortIntro}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. A JOURNEY THROUGH NEPAL (Interactive Map) */}
      <section className="section section--beige section--bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">03</span> A Journey Through Nepal
                </span>
                <h2 className="section-title">Elevation Written on the Plate</h2>
                <p className="section-lead">
                  Select a geographic belt or regional pin on the map to explore how climate, trade routes, and indigenous communities shape cuisine from the high Himalayas to the Terai plains.
                </p>
              </div>
              <Link to="/regions" className="text-link">
                Explore All 7 Regions <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <NepalFoodMap initialSlug="thakali" />
        </div>
      </section>

      {/* 5. THE NEWARI FOOD HERITAGE (Deep Forest Green Editorial Feature) */}
      <section className="section section--forest">
        <div className="container">
          <div className="newari-hero-grid">
            <Reveal>
              <span className="eyebrow eyebrow--light">
                <span className="eyebrow-num">04</span> Special Feature · नेवारी खाद्य परम्परा
              </span>
              <h2 className="section-title" style={{ color: 'var(--ivory)', marginTop: '0.75rem' }}>
                The Newari Food Heritage
              </h2>
              <p className="section-lead" style={{ marginTop: '1.25rem' }}>
                Born within the fertile Kathmandu Valley of Kathmandu, Patan, Bhaktapur, and Kirtipur, Newar gastronomy is among South Asia&apos;s most intricate culinary traditions—where beaten rice, mustard oil, charred smoke, fermented legumes, and ceremonial sweets mark every turn of the lunar calendar.
              </p>
              <p style={{ color: 'rgba(246,241,232,0.72)', lineHeight: 1.75, marginTop: '1rem', maxWidth: '54ch' }}>
                From stitched sal-leaf Samay Baji platters and molten chaku-filled Yomari to Bhaktapur&apos;s terracotta-set Juju Dhau and pan-griddled lentil Wo, every dish carries generations of craft and communal feasting.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
                <Link to="/explore?category=Newari" className="btn btn--primary">
                  Explore Newari Dishes <ArrowRight size={15} />
                </Link>
                {newariLead && (
                  <Link to={`/dish/${newariLead.slug}`} className="btn btn--outline-light">
                    Inside Samay Baji
                  </Link>
                )}
              </div>
            </Reveal>

            {newariLead && (
              <Reveal delay={0.14} className="editorial-hover">
                <Link to={`/dish/${newariLead.slug}`}>
                  <DishMedia dish={newariLead} aspect="4-3" tone="forest" showFavorite />
                </Link>
                <div className="editorial-caption" style={{ color: 'rgba(246,241,232,0.68)', borderTopColor: 'var(--rule-light)' }}>
                  <span>{newariLead.photoCaption}</span>
                  <span className="devanagari" style={{ color: 'var(--beige)' }}>{newariLead.nepaliName}</span>
                </div>
              </Reveal>
            )}
          </div>

          <div className="newari-mosaic">
            {newariMosaic.map((dish, idx) => (
              <Reveal key={dish.slug} delay={0.07 * idx}>
                <Link to={`/dish/${dish.slug}`} className="newari-card editorial-hover">
                  <DishMedia dish={dish} aspect={dish.aspect === 'portrait' ? '3-4' : '4-3'} tone="forest" showFavorite />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                    <h3 className="newari-card__title">{dish.name}</h3>
                    <span className="devanagari" style={{ color: 'var(--beige)', fontSize: '0.9rem' }}>
                      {dish.nepaliName}
                    </span>
                  </div>
                  <p className="newari-card__sub">{dish.shortIntro}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FLAVOURS OF THE FESTIVALS */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">05</span> Flavours of the Festivals
                </span>
                <h2 className="section-title">A Culinary Calendar of Celebration</h2>
                <p className="section-lead">
                  Across Nepal, seasons are tasted as much as they are counted—from cooling monsoon bowls of dahi chiura on Asar 15 to golden sel roti rings lit by Tihar oil lamps.
                </p>
              </div>
              <Link to="/culture" className="text-link">
                Full Cultural Guide <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="festival-tabs" role="tablist" aria-label="Nepali culinary festivals">
            {festivals.map((fest, idx) => (
              <button
                key={fest.slug}
                type="button"
                role="tab"
                aria-selected={idx === activeFestivalIdx}
                className={`festival-tab ${idx === activeFestivalIdx ? 'is-active' : ''}`}
                onClick={() => setActiveFestivalIdx(idx)}
              >
                {fest.name}
              </button>
            ))}
          </div>

          <div className="festival-spread">
            <div>
              <DishMedia
                dish={{
                  image: activeFestival.image,
                  imageSmall: activeFestival.imageSmall,
                  name: activeFestival.name,
                  nepaliName: activeFestival.nepaliName,
                  alt: `${activeFestival.name} traditional Nepali festival food`,
                }}
                aspect="4-3"
              />
            </div>

            <div>
              <span className="eyebrow">{activeFestival.season}</span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <h3 className="serif" style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3rem)' }}>
                  {activeFestival.name}
                </h3>
                <span className="devanagari" style={{ fontSize: '1.25rem', color: 'var(--terracotta)' }}>
                  {activeFestival.nepaliName}
                </span>
              </div>
              <p className="serif" style={{ fontStyle: 'italic', fontSize: '1.28rem', color: 'var(--forest)', margin: '0.65rem 0 0' }}>
                {activeFestival.tagline}
              </p>
              <p style={{ marginTop: '1.1rem', color: 'var(--ink-muted)', lineHeight: 1.75 }}>
                {activeFestival.description}
              </p>

              <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--rule)' }}>
                <div style={{ fontSize: '0.74rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-subtle)', marginBottom: '0.75rem' }}>
                  Signature Festival Foods
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem 1.6rem' }}>
                  {activeFestival.signatureFoods.map((item) => (
                    <Link key={item.slug} to={`/dish/${item.slug}`} className="text-link">
                      {item.name} <ArrowRight size={14} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INGREDIENTS OF NEPAL */}
      <section className="section section--ivory-soft section--bordered">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">06</span> Ingredients of Nepal
                </span>
                <h2 className="section-title">The Native Pantry</h2>
                <p className="section-lead">
                  High-altitude wild herbs, salt-free fermented greens, hardy mountain grains, and aromatic tempering spices that define the unmistakable fragrance of a Nepali kitchen.
                </p>
              </div>
              <Link to="/culture#ingredients" className="text-link">
                Inspect Pantry Archive <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="ingredients-grid">
            {ingredients.map((item, idx) => (
              <Reveal key={item.slug} delay={0.05 * idx}>
                <article className="ingredient-card editorial-hover" style={{ height: '100%' }}>
                  <DishMedia
                    dish={{
                      image: item.image,
                      imageSmall: item.imageSmall,
                      name: item.name,
                      nepaliName: item.nepaliName,
                      category: 'Pantry',
                      plateNumber: `P${idx + 1}`,
                      plateVariant: item.plateVariant,
                      alt: `${item.name} (${item.scientificOrLocal}) traditional Nepali ingredient`,
                    }}
                    aspect="16-10"
                  />
                  <div className="ingredient-card__body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem' }}>
                      <h3 className="serif" style={{ fontSize: '1.65rem' }}>{item.name}</h3>
                      <span className="devanagari" style={{ color: 'var(--terracotta)', fontSize: '0.96rem' }}>
                        {item.nepaliName}
                      </span>
                    </div>
                    <div className="ingredient-card__latin">{item.scientificOrLocal}</div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: '0.75rem', lineHeight: 1.65, flex: 1 }}>
                      {item.description}
                    </p>
                    <div style={{ marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid var(--rule)', fontSize: '0.78rem', color: 'var(--forest)' }}>
                      <strong>Tasting notes:</strong> {item.tastingNotes}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. DISCOVER SOMETHING NEW (Random Dish Discovery) */}
      <section className="section section--beige section--bordered">
        <div className="container">
          <Reveal>
            <div className="section-header" style={{ marginBottom: '2.25rem' }}>
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">07</span> Discover Something New
                </span>
                <h2 className="section-title">Serendipitous Tasting</h2>
              </div>
              <Link to="/culture#quiz" className="text-link">
                Take the Culinary Heritage Quiz <Sparkles size={14} />
              </Link>
            </div>
          </Reveal>

          <div className="roulette-panel">
            <div className="editorial-hover">
              <DishMedia dish={randomDish} aspect="4-3" showFavorite />
            </div>

            <div className="roulette-panel__body">
              <span className="eyebrow">
                {randomDish.category} · {randomDish.region}
              </span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.9rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <h3 className="serif" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)' }}>
                  {randomDish.name}
                </h3>
                <span className="devanagari" style={{ fontSize: '1.15rem', color: 'var(--terracotta)' }}>
                  {randomDish.nepaliName}
                </span>
              </div>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.9rem', lineHeight: 1.72 }}>
                {randomDish.shortIntro}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-subtle)', marginTop: '0.4rem', lineHeight: 1.65 }}>
                {randomDish.culturalBackground.slice(0, 180)}…
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
                <button type="button" id="random-dish-btn" className="btn btn--forest" onClick={drawRandomDish}>
                  <Shuffle size={15} /> Draw Another Dish
                </button>
                <Link to={`/dish/${randomDish.slug}`} className="btn btn--outline">
                  Read Full Story <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. STORIES BEHIND THE FOOD */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-header">
              <div className="section-header__left">
                <span className="eyebrow">
                  <span className="eyebrow-num">08</span> Stories Behind the Food
                </span>
                <h2 className="section-title">Dispatches & Cultural Essays</h2>
                <p className="section-lead">
                  Long-form readings on Himalayan ecology, salt-free fermentation, trans-Himalayan trade kitchens, and the enduring rituals of communal hospitality.
                </p>
              </div>
              <Link to="/culture" className="text-link">
                All Cultural Essays <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="stories-grid">
            {stories.map((story, idx) => (
              <Reveal key={story.slug} delay={0.07 * idx}>
                <article className="story-card editorial-hover">
                  <button
                    type="button"
                    onClick={() => setActiveStory(story)}
                    style={{ padding: 0, border: 'none', background: 'transparent', width: '100%' }}
                    aria-label={`Read story: ${story.title}`}
                  >
                    <DishMedia
                      dish={{
                        image: story.image,
                        imageSmall: story.imageSmall,
                        name: story.title,
                        nepaliName: story.nepaliSubtitle,
                        category: story.category,
                        plateNumber: `E${idx + 1}`,
                        alt: story.title,
                      }}
                      aspect="4-3"
                    />
                  </button>
                  <div>
                    <span className="eyebrow" style={{ fontSize: '0.68rem' }}>
                      {story.category} · {story.readTime}
                    </span>
                    <h3 className="serif" style={{ fontSize: '1.65rem', marginTop: '0.4rem', lineHeight: 1.15 }}>
                      <button
                        type="button"
                        onClick={() => setActiveStory(story)}
                        style={{
                          textAlign: 'left',
                          background: 'transparent',
                          border: 'none',
                          padding: 0,
                          fontFamily: 'inherit',
                          fontSize: 'inherit',
                          color: 'inherit',
                        }}
                      >
                        {story.title}
                      </button>
                    </h3>
                    <div className="devanagari" style={{ fontSize: '0.84rem', color: 'var(--terracotta)', marginTop: '0.25rem' }}>
                      {story.nepaliSubtitle}
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)', marginTop: '0.6rem', lineHeight: 1.64 }}>
                      {story.excerpt}
                    </p>
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => setActiveStory(story)}
                      style={{ background: 'transparent', borderTop: 'none', borderLeft: 'none', borderRight: 'none', marginTop: '0.45rem' }}
                    >
                      Read Essay <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StoryModal story={activeStory} onClose={() => setActiveStory(null)} />
    </>
  );
}
