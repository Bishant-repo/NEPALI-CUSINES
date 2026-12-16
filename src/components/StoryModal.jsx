import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { getDishBySlug } from '../data/catalog';
import { DishMedia } from './DishMedia';

export function StoryModal({ story, onClose }) {
  useEffect(() => {
    if (!story) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [story, onClose]);

  if (!story) return null;

  const related = (story.relatedDishes || []).map((s) => getDishBySlug(s)).filter(Boolean);

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={story.title}
      onClick={onClose}
    >
      <article
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '780px',
          backgroundColor: 'var(--ivory)',
          color: 'var(--charcoal)',
          border: '1px solid var(--rule-strong)',
          padding: 'clamp(1.5rem, 4vw, 3.25rem)',
          marginBlock: '1rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <span className="eyebrow">
            {story.category} · {story.readTime}
          </span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close essay">
            <X size={16} />
          </button>
        </div>

        <h2 className="serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginTop: '0.75rem', lineHeight: 1.08 }}>
          {story.title}
        </h2>
        <div className="devanagari" style={{ fontSize: '1.05rem', color: 'var(--terracotta)', marginTop: '0.45rem' }}>
          {story.nepaliSubtitle}
        </div>

        <div style={{ marginTop: '1.75rem' }}>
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
            aspect="16-10"
            priority
          />
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1.02rem', lineHeight: 1.82, color: 'var(--charcoal)' }}>
          {story.paragraphs.map((p, idx) => (
            <p key={idx} style={{ margin: 0 }}>
              {p}
            </p>
          ))}
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: '2.25rem', paddingTop: '1.5rem', borderTop: '1px solid var(--rule-strong)' }}>
            <div style={{ fontSize: '0.74rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ink-subtle)', marginBottom: '0.85rem' }}>
              Mentioned Dishes in the Archive
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 1.75rem' }}>
              {related.map((dish) => (
                <Link key={dish.slug} to={`/dish/${dish.slug}`} onClick={onClose} className="text-link">
                  {dish.name} <ArrowRight size={14} />
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
