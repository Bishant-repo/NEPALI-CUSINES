import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { regions, getDishBySlug } from '../data/catalog';
import { DishMedia } from './DishMedia';

const BELT_COLORS = {
  Himalayan: { fill: '#D5DCCB', active: '#243D32', label: 'Himalayan Belt (3,000m+)' },
  Hill: { fill: '#E3D5BA', active: '#8E6D49', label: 'Mid-Hills & Valleys (600–3,000m)' },
  Terai: { fill: '#DFC5A7', active: '#B75C36', label: 'Terai Alluvial Plains (<300m)' },
};

export function NepalFoodMap({ initialSlug = 'thakali' }) {
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);

  const activeRegion = regions.find((r) => r.slug === selectedSlug) || regions[0];
  const regionDishes = activeRegion.featuredDishes
    .map((slug) => getDishBySlug(slug))
    .filter(Boolean)
    .slice(0, 4);

  const selectBeltDefault = (belt) => {
    const match = regions.find((r) => r.belt === belt);
    if (match) setSelectedSlug(match.slug);
  };

  return (
    <div className="map-editorial">
      <div className="map-stage">
        <div className="map-belt-legend">
          {Object.entries(BELT_COLORS).map(([belt, cfg]) => (
            <button
              key={belt}
              type="button"
              onClick={() => selectBeltDefault(belt)}
              style={{
                background: 'transparent',
                border: 'none',
                padding: 0,
                fontSize: 'inherit',
                letterSpacing: 'inherit',
                textTransform: 'inherit',
                color: activeRegion.belt === belt ? 'var(--charcoal)' : 'var(--ink-subtle)',
                fontWeight: activeRegion.belt === belt ? 600 : 400,
              }}
            >
              <span className="legend-dot" style={{ backgroundColor: cfg.fill, border: '1px solid rgba(41,39,34,0.35)' }} />
              {cfg.label}
            </button>
          ))}
        </div>

        {/* Custom Artistic Cartographic SVG of Nepal */}
        <svg
          viewBox="0 0 820 400"
          className="nepal-svg-map"
          role="img"
          aria-label="Interactive culinary geography map of Nepal showing Himalayan, Mid-Hills, and Terai food regions"
        >
          <defs>
            <pattern id="topoLines" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M0 12 Q12 8 24 12" fill="none" stroke="rgba(41,39,34,0.05)" strokeWidth="1" />
            </pattern>
          </defs>

          <rect x="0" y="0" width="820" height="400" fill="url(#topoLines)" />

          {/* Himalayan Belt (North) */}
          <path
            className="map-belt-path"
            d="M 65 92 L 138 56 L 235 64 L 315 72 L 408 92 L 505 126 L 605 154 L 716 172 L 758 196 L 732 222 L 620 202 L 502 178 L 385 148 L 265 124 L 152 108 L 78 124 Z"
            fill={activeRegion.belt === 'Himalayan' ? '#B9C7AC' : '#DCE2D4'}
            stroke="#243D32"
            strokeWidth="1.2"
            onClick={() => selectBeltDefault('Himalayan')}
          />

          {/* Mid-Hills & Valleys Belt (Center) */}
          <path
            className="map-belt-path"
            d="M 78 124 L 152 108 L 265 124 L 385 148 L 502 178 L 620 202 L 732 222 L 748 274 L 680 286 L 560 278 L 430 252 L 304 224 L 188 192 L 104 176 Z"
            fill={activeRegion.belt === 'Hill' ? '#DFCA9F' : '#EDE2CE'}
            stroke="#243D32"
            strokeWidth="1.2"
            onClick={() => selectBeltDefault('Hill')}
          />

          {/* Terai Plains Belt (South) */}
          <path
            className="map-belt-path"
            d="M 104 176 L 188 192 L 304 224 L 430 252 L 560 278 L 680 286 L 748 274 L 742 332 L 656 344 L 548 342 L 424 316 L 288 278 L 164 234 L 116 210 Z"
            fill={activeRegion.belt === 'Terai' ? '#D6A686' : '#E7D1BC'}
            stroke="#243D32"
            strokeWidth="1.2"
            onClick={() => selectBeltDefault('Terai')}
          />

          {/* Subtle Himalayan Peak Ridges */}
          <g stroke="#243D32" strokeWidth="1" opacity="0.45" fill="none">
            <polyline points="255,96 270,78 286,96" />
            <polyline points="355,112 372,92 388,112" />
            <polyline points="555,165 574,144 592,165" />
            <polyline points="642,186 658,166 675,186" />
          </g>

          {/* Subtle River Courses (Karnali, Kali Gandaki, Koshi) */}
          <g stroke="#243D32" strokeWidth="0.9" strokeDasharray="3 4" opacity="0.32" fill="none">
            <path d="M 178 96 Q 190 156 172 225" />
            <path d="M 310 92 Q 332 162 346 275" />
            <path d="M 652 184 Q 642 252 624 334" />
          </g>

          {/* Compass Rose / Cartographic Scale */}
          <g transform="translate(74, 330)" stroke="#243D32" opacity="0.55">
            <line x1="0" y1="-16" x2="0" y2="16" strokeWidth="1" />
            <line x1="-16" y1="0" x2="16" y2="0" strokeWidth="1" />
            <polygon points="0,-18 -3,-10 3,-10" fill="#B75C36" stroke="none" />
            <text x="0" y="-22" textAnchor="middle" fontSize="9" fill="#292722" stroke="none" letterSpacing="1.5">N</text>
          </g>

          {/* Interactive Regional Pins */}
          {regions.map((region) => {
            const isSelected = region.slug === activeRegion.slug;
            const { cx, cy } = region.mapCoords;
            return (
              <g key={region.slug} className="map-pin-group">
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="18"
                    fill="none"
                    stroke="#B75C36"
                    strokeWidth="1.3"
                    opacity="0.7"
                    style={{ pointerEvents: 'none' }}
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r="19"
                  fill="rgba(0, 0, 0, 0.001)"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${region.name}`}
                  style={{ cursor: 'pointer', pointerEvents: 'all' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSlug(region.slug);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedSlug(region.slug);
                    }
                  }}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 8 : 5.5}
                  fill={isSelected ? '#B75C36' : '#243D32'}
                  stroke="#F6F1E8"
                  strokeWidth="2"
                  style={{ pointerEvents: 'none' }}
                />
                <text
                  x={cx}
                  y={cy > 260 ? cy + 23 : cy - 14}
                  textAnchor="middle"
                  fontSize={isSelected ? '12.5' : '11'}
                  fontWeight={isSelected ? '600' : '500'}
                  fill={isSelected ? '#292722' : '#4E4A42'}
                  style={{ fontFamily: 'var(--font-sans)', pointerEvents: 'none' }}
                >
                  {region.name.split(' & ')[0]}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="map-region-pills" role="tablist" aria-label="Select culinary region">
          {regions.map((r) => (
            <button
              key={r.slug}
              type="button"
              role="tab"
              aria-selected={r.slug === activeRegion.slug}
              className={`region-tab-btn ${r.slug === activeRegion.slug ? 'is-active' : ''}`}
              onClick={() => setSelectedSlug(r.slug)}
            >
              {r.name.split(' & ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Spotlight Panel */}
      <div className="region-spotlight">
        <div>
          <span className="eyebrow">
            {activeRegion.belt} Belt · {activeRegion.elevation}
          </span>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', marginTop: '0.45rem' }}>
            <h3 className="serif" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)' }}>
              {activeRegion.name}
            </h3>
            <span className="devanagari" style={{ fontSize: '1.15rem', color: 'var(--terracotta)' }}>
              {activeRegion.nepaliName}
            </span>
          </div>
          <p className="serif" style={{ fontStyle: 'italic', fontSize: '1.22rem', color: 'var(--forest)', margin: '0.5rem 0 0' }}>
            {activeRegion.tagline}
          </p>
        </div>

        <DishMedia
          dish={{
            image: activeRegion.image,
            imageSmall: activeRegion.imageSmall,
            name: activeRegion.name,
            nepaliName: activeRegion.nepaliName,
            alt: `${activeRegion.name} traditional Nepali regional cuisine`,
          }}
          aspect="16-10"
        />

        <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--ink-muted)', lineHeight: 1.7 }}>
          {activeRegion.summary}
        </p>

        <div>
          <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-subtle)', marginBottom: '0.55rem' }}>
            Signature Ingredients
          </div>
          <div className="region-spotlight__chips">
            {activeRegion.signatureIngredients.map((item) => (
              <span key={item} className="tag-chip">{item}</span>
            ))}
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--rule)', paddingTop: '1rem' }}>
          <div style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-subtle)', marginBottom: '0.6rem' }}>
            Dishes from this Region
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem 1.4rem' }}>
            {regionDishes.map((dish) => (
              <Link key={dish.slug} to={`/dish/${dish.slug}`} className="text-link">
                {dish.name} <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
