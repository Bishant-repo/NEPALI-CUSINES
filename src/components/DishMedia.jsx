import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';

function ArchivalVectorArt({ variant, tone }) {
  const stroke = tone === 'forest' ? '#E9DCC4' : '#243D32';
  const accent = tone === 'forest' ? '#D48A67' : '#B75C36';
  const subtle = tone === 'forest' ? 'rgba(233,220,196,0.35)' : 'rgba(41,39,34,0.22)';

  switch (variant) {
    case 'momo':
    case 'jholmomo':
    case 'cmomo':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="108" rx="64" ry="16" stroke={subtle} strokeWidth="1" />
          <path d="M36 96C36 62 60 40 90 40C120 40 144 62 144 96C144 107 120 114 90 114C60 114 36 107 36 96Z" stroke={stroke} strokeWidth="1.4" />
          <path d="M90 40C84 54 78 66 66 78M90 40C90 56 90 70 90 84M90 40C96 54 102 66 114 78" stroke={stroke} strokeWidth="1.2" />
          <path d="M90 40C76 47 64 56 50 70M90 40C104 47 116 56 130 70" stroke={stroke} strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="90" cy="40" r="6" stroke={accent} strokeWidth="1.5" />
          <path d="M74 26C74 18 80 18 80 10M90 22C90 14 96 14 96 6M106 26C106 18 112 18 112 10" stroke={accent} strokeWidth="1.1" strokeLinecap="round" />
          {variant === 'jholmomo' && (
            <path d="M24 102C44 96 64 108 90 102C116 96 136 108 156 102" stroke={accent} strokeWidth="1.4" />
          )}
        </svg>
      );
    case 'jujudhau':
      return (
        <svg viewBox="0 0 160 160" fill="none" aria-hidden="true">
          <ellipse cx="80" cy="64" rx="48" ry="14" stroke={stroke} strokeWidth="1.4" />
          <ellipse cx="80" cy="64" rx="38" ry="9" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M32 64C34 106 50 124 80 124C110 124 126 106 128 64" stroke={stroke} strokeWidth="1.5" />
          <path d="M52 121L56 132H104L108 121" stroke={stroke} strokeWidth="1.3" />
          <path d="M108 32L86 68" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="82" cy="72" rx="8" ry="4" transform="rotate(-30 82 72)" stroke={accent} strokeWidth="1.3" />
          <path d="M40 86C56 92 104 92 120 86" stroke={subtle} strokeWidth="1" />
        </svg>
      );
    case 'tongba':
      return (
        <svg viewBox="0 0 160 170" fill="none" aria-hidden="true">
          <path d="M52 58H108L102 142H58L52 58Z" stroke={stroke} strokeWidth="1.5" />
          <ellipse cx="80" cy="58" rx="28" ry="8" stroke={stroke} strokeWidth="1.3" />
          <line x1="54" y1="80" x2="106" y2="80" stroke={accent} strokeWidth="2" />
          <line x1="56" y1="120" x2="104" y2="120" stroke={accent} strokeWidth="2" />
          <path d="M88 58L114 14" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="114" cy="14" r="3" stroke={accent} strokeWidth="1.3" />
          <path d="M58 142L54 150H106L102 142" stroke={stroke} strokeWidth="1.3" />
          <path d="M68 38C68 30 74 30 74 22M80 34C80 26 86 26 86 18" stroke={subtle} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'lakhamari':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <circle cx="90" cy="70" r="46" stroke={subtle} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M90 70C90 58 106 58 106 70C106 88 74 88 74 70C74 44 122 44 122 70C122 104 58 104 58 70C58 30 134 30 134 70" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="90" cy="70" r="4" fill={accent} />
        </svg>
      );
    case 'samosa':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <path d="M90 28L142 106H38L90 28Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M90 28L104 106" stroke={subtle} strokeWidth="1.1" />
          <path d="M44 100H136" stroke={accent} strokeWidth="1.1" strokeDasharray="4 3" />
          <circle cx="76" cy="74" r="2.2" fill={accent} />
          <circle cx="90" cy="84" r="2.2" fill={accent} />
          <circle cx="106" cy="72" r="2.2" fill={accent} />
        </svg>
      );
    case 'timur':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <path d="M36 112C64 90 104 68 144 30" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M74 86C62 66 54 62 42 58M98 68C106 46 114 40 128 32M112 58C128 66 138 72 146 84" stroke={stroke} strokeWidth="1.2" />
          <circle cx="72" cy="54" r="7" stroke={accent} strokeWidth="1.5" />
          <circle cx="72" cy="54" r="2.5" fill={stroke} />
          <circle cx="96" cy="42" r="6.5" stroke={accent} strokeWidth="1.5" />
          <circle cx="96" cy="42" r="2" fill={stroke} />
          <circle cx="122" cy="74" r="7" stroke={accent} strokeWidth="1.5" />
          <circle cx="122" cy="74" r="2.5" fill={stroke} />
          <circle cx="60" cy="96" r="6" stroke={accent} strokeWidth="1.4" />
        </svg>
      );
    case 'chhurpi':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <path d="M34 70C64 56 116 56 146 70" stroke={accent} strokeWidth="1.3" strokeDasharray="3 3" />
          <rect x="46" y="54" width="24" height="32" rx="2" stroke={stroke} strokeWidth="1.4" />
          <rect x="78" y="48" width="24" height="38" rx="2" stroke={stroke} strokeWidth="1.4" />
          <rect x="110" y="54" width="24" height="32" rx="2" stroke={stroke} strokeWidth="1.4" />
          <line x1="58" y1="42" x2="58" y2="98" stroke={subtle} strokeWidth="1" />
          <line x1="90" y1="36" x2="90" y2="98" stroke={subtle} strokeWidth="1" />
          <line x1="122" y1="42" x2="122" y2="98" stroke={subtle} strokeWidth="1" />
        </svg>
      );
    case 'spices':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <circle cx="62" cy="74" r="26" stroke={stroke} strokeWidth="1.4" />
          <circle cx="62" cy="74" r="18" stroke={accent} strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="120" cy="64" r="22" stroke={stroke} strokeWidth="1.4" />
          <circle cx="106" cy="100" r="16" stroke={stroke} strokeWidth="1.3" />
          <path d="M134 94C144 82 150 94 142 108C136 116 126 112 134 94Z" stroke={accent} strokeWidth="1.4" />
        </svg>
      );
    case 'lassi':
      return (
        <svg viewBox="0 0 160 160" fill="none" aria-hidden="true">
          <path d="M52 38H108L98 134H62L52 38Z" stroke={stroke} strokeWidth="1.5" />
          <ellipse cx="80" cy="38" rx="28" ry="8" stroke={stroke} strokeWidth="1.3" />
          <path d="M56 54C68 48 92 48 104 54" stroke={accent} strokeWidth="1.5" />
          <circle cx="72" cy="44" r="2.2" fill={accent} />
          <circle cx="82" cy="40" r="2.5" fill={accent} />
          <circle cx="91" cy="45" r="2" fill={accent} />
          <path d="M58 100H102" stroke={subtle} strokeWidth="1" />
        </svg>
      );
    case 'bagiya':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <path d="M36 78C56 44 124 44 144 78C124 98 56 98 36 78Z" stroke={stroke} strokeWidth="1.5" />
          <path d="M52 78C72 64 108 64 128 78" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M50 104C70 92 110 92 130 104" stroke={subtle} strokeWidth="1.2" />
        </svg>
      );
    case 'thekuwa':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="70" rx="52" ry="34" stroke={stroke} strokeWidth="1.5" />
          <line x1="48" y1="70" x2="132" y2="70" stroke={accent} strokeWidth="1.3" />
          <path d="M64 70L76 50M64 70L76 90M90 70L102 48M90 70L102 92M114 70L122 56M114 70L122 84" stroke={stroke} strokeWidth="1.2" />
          <ellipse cx="90" cy="70" rx="44" ry="26" stroke={subtle} strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );
    case 'khapse':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <path d="M40 52C64 36 86 64 90 70C94 76 116 104 140 88" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M40 88C64 104 86 76 90 70C94 64 116 36 140 52" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M48 64C70 54 110 86 132 76" stroke={accent} strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="90" cy="70" r="6" stroke={accent} strokeWidth="1.4" />
        </svg>
      );
    case 'batuk':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <circle cx="76" cy="74" r="34" stroke={stroke} strokeWidth="1.6" />
          <circle cx="76" cy="74" r="11" stroke={stroke} strokeWidth="1.4" />
          <circle cx="76" cy="74" r="23" stroke={accent} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="118" cy="60" r="24" stroke={subtle} strokeWidth="1.3" />
          <circle cx="118" cy="60" r="8" stroke={subtle} strokeWidth="1.2" />
        </svg>
      );
    case 'ghonghi':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <path d="M42 96C66 96 108 86 138 46C124 46 84 54 42 96Z" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M68 88C64 76 72 68 82 68M90 78C86 68 94 60 104 60M110 66C108 58 114 52 122 52" stroke={accent} strokeWidth="1.2" />
          <ellipse cx="52" cy="92" rx="10" ry="7" transform="rotate(-24 52 92)" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'laphing':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <rect x="34" y="48" width="112" height="44" rx="22" stroke={stroke} strokeWidth="1.5" />
          <line x1="60" y1="48" x2="60" y2="92" stroke={stroke} strokeWidth="1.2" />
          <line x1="86" y1="48" x2="86" y2="92" stroke={stroke} strokeWidth="1.2" />
          <line x1="112" y1="48" x2="112" y2="92" stroke={stroke} strokeWidth="1.2" />
          <path d="M44 106C68 98 112 98 136 106" stroke={accent} strokeWidth="1.4" />
          <circle cx="72" cy="70" r="3" fill={accent} />
          <circle cx="99" cy="66" r="2.5" fill={accent} />
        </svg>
      );
    case 'jerryswari':
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <circle cx="106" cy="74" r="36" stroke={subtle} strokeWidth="1.2" />
          <path d="M72 72C72 60 88 60 88 72C88 88 58 88 58 72C58 48 102 48 102 72C102 100 44 100 44 72" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M106 44C122 50 132 62 132 76" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 140" fill="none" aria-hidden="true">
          <ellipse cx="90" cy="58" rx="54" ry="14" stroke={stroke} strokeWidth="1.4" />
          <path d="M36 58C38 96 58 112 90 112C122 112 142 96 144 58" stroke={stroke} strokeWidth="1.5" />
          <path d="M64 110L68 120H112L116 110" stroke={stroke} strokeWidth="1.2" />
          <path d="M54 58C72 52 108 52 126 58" stroke={accent} strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M74 34C74 26 80 26 80 18M90 30C90 22 96 22 96 14M106 34C106 26 112 26 112 18" stroke={accent} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
  }
}

export function DishMedia({
  dish,
  aspect = '4-3',
  priority = false,
  showFavorite = false,
  compact = false,
  tone = 'ivory',
  onClick,
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const { isFavorite, toggleFavorite } = usePreferences();
  const saved = dish?.slug ? isFavorite(dish.slug) : false;

  const currentSrc = dish?.image || null;
  const hasPhoto = Boolean(currentSrc) && failedSrc !== currentSrc;

  const handleFavClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (dish?.slug) toggleFavorite(dish.slug);
  };

  return (
    <div
      className={`media-frame media-frame--${aspect}`}
      onClick={onClick}
      style={onClick ? { cursor: 'zoom-in' } : undefined}
    >
      {showFavorite && dish?.slug && (
        <button
          type="button"
          className={`fav-pill-btn ${saved ? 'is-saved' : ''}`}
          onClick={handleFavClick}
          aria-label={saved ? `Remove ${dish.name} from saved dishes` : `Save ${dish.name} to favorites`}
          title={saved ? 'Saved in favorites' : 'Save dish'}
        >
          <Bookmark size={16} fill={saved ? 'currentColor' : 'none'} strokeWidth={1.7} />
        </button>
      )}

      {hasPhoto ? (
        <img
          key={currentSrc}
          src={currentSrc}
          srcSet={dish.imageSmall ? `${dish.imageSmall} 640w, ${currentSrc} 1152w` : undefined}
          sizes={compact ? '64px' : '(max-width: 640px) 95vw, (max-width: 1024px) 50vw, 38vw'}
          alt={dish.alt || `${dish.name} — traditional Nepali dish`}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailedSrc(currentSrc)}
        />
      ) : (
        <div
          className={`archival-plate ${tone === 'forest' ? 'archival-plate--forest' : ''}`}
          style={compact ? { padding: '0.25rem', justifyContent: 'center' } : undefined}
          role="img"
          aria-label={dish?.alt || `${dish?.name || 'Nepali dish'} archival culinary illustration`}
        >
          {!compact && <div className="archival-plate__inner-border" />}
          {!compact && (
            <div
              className="archival-plate__top"
              style={{
                justifyContent: 'flex-start',
                gap: '0.6rem',
                paddingRight: showFavorite ? '2.75rem' : undefined,
              }}
            >
              <span>Plate {dish?.plateNumber || 'I'}</span>
              <span aria-hidden="true">·</span>
              <span>{dish?.category || 'Archive'}</span>
            </div>
          )}
          <div className="archival-plate__art" style={compact ? { padding: '0.15rem' } : undefined}>
            <ArchivalVectorArt variant={dish?.plateVariant} tone={tone} />
          </div>
          {!compact && (
            <div className="archival-plate__bottom">
              <span className="archival-plate__nepali">{dish?.nepaliName}</span>
              <span className="archival-plate__label">{dish?.name}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
