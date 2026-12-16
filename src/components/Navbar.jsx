import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bookmark, Menu, Search, X, ArrowUpRight } from 'lucide-react';
import { allDishes, getDishBySlug } from '../data/catalog';
import { usePreferences } from '../context/PreferencesContext';
import { DishMedia } from './DishMedia';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore Foods' },
  { to: '/regions', label: 'Regions' },
  { to: '/culture', label: 'Food Culture' },
  { to: '/recipes', label: 'Recipes' },
  { to: '/about', label: 'About' },
];

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = usePreferences();

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [favOpen, setFavOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setFavOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const searchMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allDishes.slice(0, 6);
    return allDishes
      .filter((d) => {
        const hay = `${d.name} ${d.nepaliName} ${d.category} ${d.region} ${d.shortIntro} ${d.ingredients.join(' ')}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 10);
  }, [query]);

  const savedDishes = useMemo(
    () => favorites.map((slug) => getDishBySlug(slug)).filter(Boolean),
    [favorites]
  );

  const headerVariant = isHome && !scrolled ? 'site-header--transparent' : 'site-header--solid';

  return (
    <>
      <header className={`site-header ${headerVariant}`}>
        <div className="container site-header__inner">
          <Link to="/" className="brand-mark" aria-label="Nepal Food Explorer Home">
            <span className="brand-mark__title">Nepal Food Explorer</span>
            <span className="brand-mark__sub">नेपालको स्वाद र संस्कृति</span>
          </Link>

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `site-nav__link ${isActive ? 'is-active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              id="open-search-btn"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search dishes"
            >
              <Search size={15} strokeWidth={1.8} />
              <span className="icon-btn__label">Search</span>
            </button>

            <button
              type="button"
              id="open-favorites-btn"
              className="icon-btn"
              onClick={() => setFavOpen(true)}
              aria-label={`Saved dishes (${savedDishes.length})`}
            >
              <Bookmark size={15} strokeWidth={1.8} />
              <span className="fav-count">{savedDishes.length}</span>
            </button>

            <button
              type="button"
              id="open-mobile-menu-btn"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search Nepali dishes"
          onClick={() => setSearchOpen(false)}
        >
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <div className="search-modal__top">
              <Search size={20} strokeWidth={1.6} />
              <input
                type="search"
                id="global-search-input"
                className="search-modal__input"
                placeholder="Search Dal Bhat, Yomari, Timur, Mustang…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={16} />
              </button>
            </div>

            <div className="search-results">
              {searchMatches.length === 0 ? (
                <p style={{ padding: '1.5rem 0', color: 'var(--ink-muted)' }}>
                  No dishes matched “{query}”. Try searching by region (Mustang, Bhaktapur, Terai) or ingredient (timur, gundruk, buckwheat).
                </p>
              ) : (
                searchMatches.map((dish) => (
                  <button
                    key={dish.slug}
                    type="button"
                    className="search-result-item"
                    style={{ textAlign: 'left', background: 'transparent', borderLeft: 'none', borderRight: 'none', borderTop: 'none' }}
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery('');
                      navigate(`/dish/${dish.slug}`);
                    }}
                  >
                    <div className="search-result-item__thumb">
                      <DishMedia dish={dish} aspect="4-3" compact />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem' }}>
                        <strong className="serif" style={{ fontSize: '1.25rem', fontWeight: 500 }}>
                          {dish.name}
                        </strong>
                        <span className="devanagari" style={{ fontSize: '0.85rem', color: 'var(--terracotta)' }}>
                          {dish.nepaliName}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-subtle)', marginTop: '0.15rem' }}>
                        {dish.category} · {dish.region}
                      </div>
                    </div>
                    <ArrowUpRight size={16} style={{ color: 'var(--ink-subtle)' }} />
                  </button>
                ))
              )}
            </div>

            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--ink-subtle)' }}>
              <span>{allDishes.length} curated dishes in the archive</span>
              <Link to={`/explore${query ? `?q=${encodeURIComponent(query)}` : ''}`} onClick={() => setSearchOpen(false)} className="text-link">
                Browse full catalog
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Favorites Drawer */}
      {favOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Saved favorite dishes"
          onClick={() => setFavOpen(false)}
        >
          <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--rule-strong)', paddingBottom: '1rem' }}>
              <div>
                <span className="eyebrow">Personal Archive</span>
                <h2 className="serif" style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Saved Dishes</h2>
              </div>
              <button type="button" className="icon-btn" onClick={() => setFavOpen(false)} aria-label="Close saved dishes">
                <X size={16} />
              </button>
            </div>

            {savedDishes.length === 0 ? (
              <div style={{ marginTop: '2.5rem', color: 'var(--ink-muted)' }}>
                <p>You have not bookmarked any dishes yet. Tap the bookmark icon on any dish to build your personal Nepali culinary list—stored privately in your browser.</p>
                <Link to="/explore" className="btn btn--forest" style={{ marginTop: '1rem' }} onClick={() => setFavOpen(false)}>
                  Explore Dishes
                </Link>
              </div>
            ) : (
              <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                {savedDishes.map((dish) => (
                  <div
                    key={dish.slug}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '76px 1fr auto',
                      gap: '0.9rem',
                      alignItems: 'center',
                      paddingBottom: '1rem',
                      borderBottom: '1px solid var(--rule)',
                    }}
                  >
                    <Link to={`/dish/${dish.slug}`} onClick={() => setFavOpen(false)}>
                      <DishMedia dish={dish} aspect="4-3" compact />
                    </Link>
                    <div>
                      <Link to={`/dish/${dish.slug}`} onClick={() => setFavOpen(false)}>
                        <div className="serif" style={{ fontSize: '1.25rem', lineHeight: 1.15 }}>{dish.name}</div>
                      </Link>
                      <div className="devanagari" style={{ fontSize: '0.82rem', color: 'var(--terracotta)' }}>
                        {dish.nepaliName}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-subtle)' }}>{dish.region}</div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => toggleFavorite(dish.slug)}
                      aria-label={`Remove ${dish.name}`}
                      title="Remove"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setMobileOpen(false)}
        >
          <div className="drawer-panel drawer-panel--forest" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--rule-light)', paddingBottom: '1rem' }}>
              <div className="brand-mark">
                <span className="brand-mark__title">Nepal Food Explorer</span>
                <span className="brand-mark__sub">नेपालको स्वाद र संस्कृति</span>
              </div>
              <button type="button" className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close navigation">
                <X size={18} />
              </button>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', marginTop: '2rem' }} aria-label="Mobile menu">
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '1rem',
                    padding: '1.05rem 0',
                    borderBottom: '1px solid var(--rule-light)',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.85rem',
                  }}
                >
                  <span style={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--sage)' }}>
                    0{idx + 1}
                  </span>
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>

            <div style={{ marginTop: 'auto', paddingTop: '2rem', fontSize: '0.84rem', color: 'rgba(246,241,232,0.7)' }}>
              An independent static cultural archive celebrating the regional flavours of Nepal.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
