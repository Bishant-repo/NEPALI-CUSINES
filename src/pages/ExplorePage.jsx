import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Bookmark, Search, Shuffle, X } from 'lucide-react';
import { allDishes, categories, regions } from '../data/catalog';
import { DishMedia } from '../components/DishMedia';
import { usePreferences } from '../context/PreferencesContext';
import { usePageMeta } from '../hooks/usePageMeta';

export function ExplorePage() {
  usePageMeta(
    'Explore Nepali Foods',
    'Search and filter 40 authentic Nepali dishes across traditional thalis, Newari cuisine, street food, sweets, drinks, and regional specialties.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { favorites } = usePreferences();

  const category = searchParams.get('category') || 'All';
  const region = searchParams.get('region') || 'all';
  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const regObj = regions.find((r) => r.slug === region);
    const regFeatured = new Set(regObj?.featuredDishes || []);
    const favSet = new Set(favorites);

    return allDishes.filter((dish) => {
      if (onlyFavorites && !favSet.has(dish.slug)) return false;

      if (category !== 'All') {
        const cats = dish.categories || [dish.category];
        if (!cats.includes(category)) return false;
      }

      if (region !== 'all') {
        if (dish.regionSlug !== region && !regFeatured.has(dish.slug)) return false;
      }

      if (q) {
        const hay = `${dish.name} ${dish.nepaliName} ${dish.category} ${dish.region} ${dish.shortIntro} ${dish.ingredients.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [query, category, region, onlyFavorites, favorites]);

  const handleCategoryChange = (nextCat) => {
    const next = new URLSearchParams(searchParams);
    if (nextCat === 'All') next.delete('category');
    else next.set('category', nextCat);
    setSearchParams(next, { replace: true });
  };

  const handleRegionChange = (nextReg) => {
    const next = new URLSearchParams(searchParams);
    if (nextReg === 'all') next.delete('region');
    else next.set('region', nextReg);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setQuery('');
    setOnlyFavorites(false);
    setSearchParams({}, { replace: true });
  };

  const openRandomDish = () => {
    const pool = filtered.length > 0 ? filtered : allDishes;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) navigate(`/dish/${pick.slug}`);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Culinary Archive · {allDishes.length} Dishes</span>
          <h1 className="section-title" style={{ marginTop: '0.6rem' }}>
            Explore Nepali Foods
          </h1>
          <p className="section-lead">
            Filter by tradition, geographic region, or ingredient—from steamed Kathmandu Valley yomari and Thakali brass thalis to eastern fermented kinema and Terai street flavours.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div className="filter-bar">
            <div className="filter-pills" role="tablist" aria-label="Filter by category">
              <button
                type="button"
                role="tab"
                aria-selected={category === 'All'}
                className={`filter-pill ${category === 'All' ? 'is-active' : ''}`}
                onClick={() => handleCategoryChange('All')}
              >
                All ({allDishes.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  className={`filter-pill ${category === cat.id ? 'is-active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {cat.title}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <Search size={15} style={{ position: 'absolute', left: '0.75rem', color: 'var(--ink-subtle)' }} />
                <input
                  type="search"
                  id="explore-search-input"
                  className="editorial-input"
                  style={{ paddingLeft: '2.2rem', minWidth: '220px' }}
                  placeholder="Search dishes or ingredients…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search dishes"
                />
              </div>

              <select
                id="explore-region-select"
                className="editorial-select"
                value={region}
                onChange={(e) => handleRegionChange(e.target.value)}
                aria-label="Filter by region"
              >
                <option value="all">All Regions</option>
                {regions.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                className={`filter-pill ${onlyFavorites ? 'is-active' : ''}`}
                onClick={() => setOnlyFavorites((prev) => !prev)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', height: '40px' }}
              >
                <Bookmark size={14} /> Saved ({favorites.length})
              </button>

              <button
                type="button"
                className="filter-pill"
                onClick={openRandomDish}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', height: '40px' }}
                title="Open a random dish"
              >
                <Shuffle size={14} /> Surprise Me
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', fontSize: '0.84rem', color: 'var(--ink-subtle)' }}>
            <span>
              Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? 'dish' : 'dishes'}
              {category !== 'All' ? ` in ${category}` : ''}
              {region !== 'all' ? ` · ${regions.find((r) => r.slug === region)?.name}` : ''}
            </span>
            {(query || category !== 'All' || region !== 'all' || onlyFavorites) && (
              <button
                type="button"
                onClick={resetFilters}
                style={{ background: 'transparent', border: 'none', color: 'var(--terracotta)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem' }}
              >
                <X size={14} /> Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: '4rem 2rem', border: '1px solid var(--rule)', textAlign: 'center', backgroundColor: 'var(--ivory-soft)' }}>
              <h2 className="serif" style={{ fontSize: '2rem' }}>No matching dishes found</h2>
              <p style={{ color: 'var(--ink-muted)', marginTop: '0.5rem' }}>
                Try clearing a filter or searching for another ingredient like timur, gundruk, rice, or buckwheat.
              </p>
              <button type="button" className="btn btn--forest" style={{ marginTop: '1.25rem' }} onClick={resetFilters}>
                Show All Dishes
              </button>
            </div>
          ) : (
            <div className="catalog-grid">
              {filtered.map((dish) => (
                <article key={dish.slug} className="dish-editorial-card editorial-hover">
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
                        <h2 className="dish-editorial-card__title">{dish.name}</h2>
                      </Link>
                      <span className="dish-editorial-card__nepali">{dish.nepaliName}</span>
                    </div>
                    <p className="dish-editorial-card__desc">{dish.shortIntro}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
