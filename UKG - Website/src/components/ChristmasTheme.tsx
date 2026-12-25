import React from 'react';

/**
 * Single master switch for the seasonal Christmas theme.
 * Set to `false` after the holidays to disable all festive visuals instantly.
 */
export const ENABLE_CHRISTMAS_THEME = true;

interface FlakeSpec {
  left: string;
  size: number;
  delay: string;
  duration: string;
  opacity: number;
  desktopOnly?: boolean;
  star?: boolean;
}

const SNOWFLAKES: FlakeSpec[] = [
  { left: '2%',  size: 4, delay: '-1.0s', duration: '12s', opacity: 0.72 },
  { left: '6%',  size: 6, delay: '-5.5s', duration: '15s', opacity: 0.55, desktopOnly: true },
  { left: '10%', size: 3, delay: '-3.2s', duration: '14s', opacity: 0.65 },
  { left: '15%', size: 5, delay: '-8.0s', duration: '11s', opacity: 0.78, star: true },
  { left: '20%', size: 3, delay: '-2.1s', duration: '17s', opacity: 0.52 },
  { left: '25%', size: 6, delay: '-6.8s', duration: '13s', opacity: 0.60, desktopOnly: true },
  { left: '29%', size: 4, delay: '-9.4s', duration: '15s', opacity: 0.68 },
  { left: '34%', size: 3, delay: '-1.7s', duration: '16s', opacity: 0.50, desktopOnly: true },
  { left: '39%', size: 5, delay: '-4.6s', duration: '12s', opacity: 0.74 },
  { left: '43%', size: 4, delay: '-10.2s', duration: '14s', opacity: 0.62, desktopOnly: true },
  { left: '48%', size: 6, delay: '-2.8s', duration: '11s', opacity: 0.72, star: true },
  { left: '52%', size: 3, delay: '-7.3s', duration: '16s', opacity: 0.54 },
  { left: '57%', size: 4, delay: '-5.0s', duration: '13s', opacity: 0.66, desktopOnly: true },
  { left: '61%', size: 5, delay: '-0.8s', duration: '12s', opacity: 0.76 },
  { left: '66%', size: 3, delay: '-9.1s', duration: '17s', opacity: 0.50 },
  { left: '70%', size: 6, delay: '-3.9s', duration: '14s', opacity: 0.62, desktopOnly: true },
  { left: '75%', size: 4, delay: '-6.2s', duration: '11s', opacity: 0.72, star: true },
  { left: '79%', size: 3, delay: '-11.0s', duration: '15s', opacity: 0.55 },
  { left: '84%', size: 5, delay: '-2.4s', duration: '13s', opacity: 0.70, desktopOnly: true },
  { left: '88%', size: 4, delay: '-8.5s', duration: '12s', opacity: 0.68 },
  { left: '92%', size: 6, delay: '-4.1s', duration: '16s', opacity: 0.58 },
  { left: '96%', size: 3, delay: '-7.7s', duration: '14s', opacity: 0.64 },
];

const BULB_COLORS = ['#F8E496', '#DC3E44', '#FFFFFF', '#2F9E6B', '#F0B646'];

const CHRISTMAS_CSS = `
  @keyframes ukgSnowFall {
    0% {
      transform: translate3d(0, -18px, 0) rotate(0deg);
      opacity: 0;
    }
    8% {
      opacity: var(--ukg-flake-opacity, 0.7);
    }
    50% {
      transform: translate3d(18px, 50vh, 0) rotate(120deg);
    }
    92% {
      opacity: var(--ukg-flake-opacity, 0.7);
    }
    100% {
      transform: translate3d(-14px, 103vh, 0) rotate(240deg);
      opacity: 0;
    }
  }

  @keyframes ukgLightTwinkle {
    0%, 100% {
      opacity: 0.45;
      transform: scale(0.88);
    }
    50% {
      opacity: 1;
      transform: scale(1.12);
    }
  }

  @keyframes ukgOrnamentSway {
    0%, 100% {
      transform: rotate(-3.2deg);
    }
    50% {
      transform: rotate(3.2deg);
    }
  }

  @keyframes ukgStarShimmer {
    0%, 100% {
      opacity: 0.75;
      transform: scale(0.94);
    }
    50% {
      opacity: 1;
      transform: scale(1.06);
    }
  }

  .ukg-snowflake {
    position: absolute;
    top: -14px;
    border-radius: 9999px;
    background: radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(235,245,255,0.75) 100%);
    box-shadow: 0 0 6px rgba(14, 58, 43, 0.25);
    animation: ukgSnowFall linear infinite;
    will-change: transform, opacity;
  }

  .dark .ukg-snowflake {
    background: radial-gradient(circle, rgba(255,253,245,0.98) 0%, rgba(226,242,255,0.78) 100%);
    box-shadow: 0 0 7px rgba(255, 250, 235, 0.42);
  }

  .ukg-snowflake-star {
    background: transparent !important;
    box-shadow: none !important;
    color: rgba(255, 255, 255, 0.92);
    text-shadow: 0 0 5px rgba(14, 58, 43, 0.32);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    line-height: 1;
  }

  .dark .ukg-snowflake-star {
    color: rgba(255, 252, 240, 0.94);
    text-shadow: 0 0 6px rgba(248, 228, 150, 0.5);
  }

  .ukg-xmas-bulb {
    animation: ukgLightTwinkle ease-in-out infinite;
    will-change: opacity, transform;
  }

  .ukg-ornament {
    transform-origin: 50% 0%;
    animation: ukgOrnamentSway ease-in-out infinite;
    will-change: transform;
  }

  .ukg-star-shimmer {
    transform-origin: center;
    animation: ukgStarShimmer 2.8s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .ukg-snowflake {
      display: none !important;
    }
    .ukg-xmas-bulb,
    .ukg-ornament,
    .ukg-star-shimmer {
      animation: none !important;
      opacity: 0.92 !important;
      transform: none !important;
    }
  }
`;

export const ChristmasLightsBar: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  const bulbCount = 30;
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[14px] z-[70] pointer-events-none overflow-hidden select-none"
    >
      {/* Evergreen + gold garland cord */}
      <div className="w-full h-[2px] bg-gradient-to-r from-[#0B3B28]/70 via-[#E5C158]/60 to-[#0B3B28]/70" />
      <div className="w-full flex items-start justify-around px-0.5">
        {Array.from({ length: bulbCount }).map((_, idx) => {
          const color = BULB_COLORS[idx % BULB_COLORS.length];
          const delay = `${((idx % 6) * 0.38).toFixed(2)}s`;
          const duration = `${(2.0 + (idx % 3) * 0.5).toFixed(2)}s`;
          const drop = idx % 3 === 0 ? '3px' : idx % 3 === 1 ? '5.5px' : '4px';
          return (
            <span
              key={idx}
              className={`ukg-xmas-bulb flex-col items-center shrink-0 ${
                idx % 2 === 1 ? 'hidden sm:flex' : 'flex'
              }`}
              style={{
                animationDelay: delay,
                animationDuration: duration,
              }}
            >
              <span
                className="w-[1px] bg-[#C2A691]/70"
                style={{ height: drop }}
              />
              <span
                className="w-[5.5px] h-[7px] rounded-full"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 7px ${color}, 0 0 2px #fff`,
                }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const ChristmasSnowfall: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[45] pointer-events-none overflow-hidden select-none"
    >
      {SNOWFLAKES.map((flake, i) => (
        <span
          key={i}
          className={`ukg-snowflake ${flake.star ? 'ukg-snowflake-star' : ''} ${
            flake.desktopOnly ? 'hidden sm:block' : 'block'
          }`}
          style={
            {
              left: flake.left,
              width: flake.star ? '12px' : `${flake.size}px`,
              height: flake.star ? '12px' : `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--ukg-flake-opacity': flake.opacity,
            } as React.CSSProperties
          }
        >
          {flake.star ? '❄' : null}
        </span>
      ))}
    </div>
  );
};

export const ChristmasThemeOverlay: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <>
      <style>{CHRISTMAS_CSS}</style>
      <ChristmasLightsBar />
      <ChristmasSnowfall />
    </>
  );
};

/**
 * Full festive alpine-Christmas decoration for the Website/App Hero section:
 * - Draped pine boughs with ruby holly berries in top corners
 * - Swaying gold & ruby-red glass baubles on golden cords
 * - Snow-dusted pine tree silhouettes flanking the mountain horizon
 * - Crisp snow-frost rim along the bottom edge
 */
export const HeroChristmasDecor: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
    >
      {/* Subtle warm festive glow behind hero title */}
      <div
        className="absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[260px] rounded-full opacity-35 dark:opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(248,228,150,0.38) 0%, rgba(220,62,68,0.08) 45%, transparent 72%)',
        }}
      />

      {/* Top-Left Pine Bough & Holly Garland */}
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="absolute top-[52px] sm:top-[62px] left-0 w-[135px] sm:w-[210px] h-auto opacity-90"
      >
        <path d="M-4 6 Q48 16 112 42 Q154 58 196 48" stroke="#124731" strokeWidth="5" strokeLinecap="round" />
        <path d="M-4 14 Q42 32 88 74" stroke="#0D3624" strokeWidth="4" strokeLinecap="round" />
        {/* Pine needles */}
        {[
          'M12 10 L6 28', 'M24 14 L22 34', 'M38 18 L34 38', 'M52 24 L46 44',
          'M66 30 L58 50', 'M82 36 L74 56', 'M98 42 L90 60', 'M116 46 L112 63',
          'M134 50 L132 66', 'M152 52 L152 67', 'M172 52 L176 66',
          'M16 20 L34 10', 'M36 26 L54 14', 'M58 32 L76 20', 'M82 38 L100 26',
          'M108 44 L126 32', 'M136 48 L154 36', 'M162 49 L178 38',
          'M18 28 L8 46', 'M32 38 L22 56', 'M48 48 L38 66', 'M64 58 L54 74',
        ].map((d, i) => (
          <path key={i} d={d} stroke={i % 2 === 0 ? '#1C6B49' : '#268057'} strokeWidth="2.4" strokeLinecap="round" />
        ))}
        {/* Frost highlight flecks */}
        <circle cx="28" cy="14" r="1.4" fill="#fff" fillOpacity="0.7" />
        <circle cx="64" cy="28" r="1.5" fill="#fff" fillOpacity="0.65" />
        <circle cx="110" cy="40" r="1.3" fill="#fff" fillOpacity="0.7" />
        <circle cx="152" cy="48" r="1.4" fill="#fff" fillOpacity="0.65" />
        {/* Ruby Holly Berry Clusters */}
        <g>
          <circle cx="32" cy="24" r="4" fill="#D1363E" />
          <circle cx="39" cy="27" r="3.6" fill="#E34B52" />
          <circle cx="34" cy="31" r="3.4" fill="#B52A31" />
          <circle cx="31" cy="22.8" r="1.1" fill="#FFD1D3" fillOpacity="0.8" />
        </g>
        <g>
          <circle cx="96" cy="44" r="3.8" fill="#D1363E" />
          <circle cx="102.5" cy="47.5" r="3.4" fill="#E34B52" />
          <circle cx="98" cy="51" r="3.2" fill="#B52A31" />
          <circle cx="95" cy="42.8" r="1" fill="#FFD1D3" fillOpacity="0.8" />
        </g>
        <circle cx="150" cy="52" r="3.4" fill="#F2CB61" />
        <circle cx="149" cy="50.8" r="1" fill="#FFF7D6" />
      </svg>

      {/* Top-Right Pine Bough & Holly Garland (mirrored) */}
      <svg
        viewBox="0 0 220 130"
        fill="none"
        className="absolute top-[52px] sm:top-[62px] right-0 w-[135px] sm:w-[210px] h-auto opacity-90 -scale-x-100"
      >
        <path d="M-4 6 Q48 16 112 42 Q154 58 196 48" stroke="#124731" strokeWidth="5" strokeLinecap="round" />
        <path d="M-4 14 Q42 32 88 74" stroke="#0D3624" strokeWidth="4" strokeLinecap="round" />
        {[
          'M12 10 L6 28', 'M24 14 L22 34', 'M38 18 L34 38', 'M52 24 L46 44',
          'M66 30 L58 50', 'M82 36 L74 56', 'M98 42 L90 60', 'M116 46 L112 63',
          'M134 50 L132 66', 'M152 52 L152 67', 'M172 52 L176 66',
          'M16 20 L34 10', 'M36 26 L54 14', 'M58 32 L76 20', 'M82 38 L100 26',
          'M108 44 L126 32', 'M136 48 L154 36', 'M162 49 L178 38',
          'M18 28 L8 46', 'M32 38 L22 56', 'M48 48 L38 66', 'M64 58 L54 74',
        ].map((d, i) => (
          <path key={i} d={d} stroke={i % 2 === 0 ? '#1C6B49' : '#268057'} strokeWidth="2.4" strokeLinecap="round" />
        ))}
        <circle cx="28" cy="14" r="1.4" fill="#fff" fillOpacity="0.7" />
        <circle cx="64" cy="28" r="1.5" fill="#fff" fillOpacity="0.65" />
        <circle cx="110" cy="40" r="1.3" fill="#fff" fillOpacity="0.7" />
        <circle cx="152" cy="48" r="1.4" fill="#fff" fillOpacity="0.65" />
        <g>
          <circle cx="32" cy="24" r="4" fill="#D1363E" />
          <circle cx="39" cy="27" r="3.6" fill="#E34B52" />
          <circle cx="34" cy="31" r="3.4" fill="#B52A31" />
          <circle cx="31" cy="22.8" r="1.1" fill="#FFD1D3" fillOpacity="0.8" />
        </g>
        <g>
          <circle cx="96" cy="44" r="3.8" fill="#D1363E" />
          <circle cx="102.5" cy="47.5" r="3.4" fill="#E34B52" />
          <circle cx="98" cy="51" r="3.2" fill="#B52A31" />
          <circle cx="95" cy="42.8" r="1" fill="#FFD1D3" fillOpacity="0.8" />
        </g>
        <circle cx="150" cy="52" r="3.4" fill="#F2CB61" />
        <circle cx="149" cy="50.8" r="1" fill="#FFF7D6" />
      </svg>

      {/* Hanging Glass Baubles (Left) */}
      <div
        className="ukg-ornament hidden sm:flex flex-col items-center absolute top-[62px] left-[74px] md:left-[120px]"
        style={{ animationDuration: '4.1s' }}
      >
        <span className="w-[1px] h-14 bg-gradient-to-b from-[#E5C158]/80 to-[#F8E496]" />
        <span className="w-2.5 h-1.5 rounded-t-xs bg-[#E5C158] border border-[#8E6F36]/70" />
        <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#F05B61] via-[#C92B34] to-[#7B151C] shadow-[0_6px_16px_rgba(201,43,52,0.45)] border border-[#FFD6D8]/35 relative">
          <span className="absolute top-1 left-1.5 w-2 h-1.5 rounded-full bg-white/55 blur-[0.5px]" />
        </span>
      </div>

      <div
        className="ukg-ornament hidden md:flex flex-col items-center absolute top-[66px] left-[168px]"
        style={{ animationDuration: '4.8s', animationDelay: '-1.4s' }}
      >
        <span className="w-[1px] h-9 bg-gradient-to-b from-[#E5C158]/80 to-[#F8E496]" />
        <span className="w-2 h-1.5 rounded-t-xs bg-[#D4AF5A]" />
        <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#FFF2B8] via-[#E5C158] to-[#9E7628] shadow-[0_5px_14px_rgba(229,193,88,0.45)] border border-white/45 relative">
          <span className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white/65" />
        </span>
      </div>

      {/* Hanging Glass Baubles (Right) */}
      <div
        className="ukg-ornament hidden sm:flex flex-col items-center absolute top-[62px] right-[74px] md:right-[120px]"
        style={{ animationDuration: '4.4s', animationDelay: '-0.8s' }}
      >
        <span className="w-[1px] h-14 bg-gradient-to-b from-[#E5C158]/80 to-[#F8E496]" />
        <span className="w-2.5 h-1.5 rounded-t-xs bg-[#E5C158] border border-[#8E6F36]/70" />
        <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FFF2B8] via-[#E5C158] to-[#9E7628] shadow-[0_6px_16px_rgba(229,193,88,0.45)] border border-white/45 relative">
          <span className="absolute top-1 left-1.5 w-2 h-1.5 rounded-full bg-white/65 blur-[0.5px]" />
        </span>
      </div>

      <div
        className="ukg-ornament hidden md:flex flex-col items-center absolute top-[66px] right-[168px]"
        style={{ animationDuration: '5.1s', animationDelay: '-2.1s' }}
      >
        <span className="w-[1px] h-9 bg-gradient-to-b from-[#E5C158]/80 to-[#F8E496]" />
        <span className="w-2 h-1.5 rounded-t-xs bg-[#D4AF5A]" />
        <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#F05B61] via-[#C92B34] to-[#7B151C] shadow-[0_5px_14px_rgba(201,43,52,0.45)] border border-[#FFD6D8]/35 relative">
          <span className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white/55" />
        </span>
      </div>

      {/* Snow-Dusted Pine Trees Flanking Bottom Mountain Horizon */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="hidden sm:block absolute bottom-6 left-2 md:left-8 w-20 md:w-28 h-auto opacity-65 dark:opacity-80"
      >
        <polygon points="36,16 14,56 58,56" fill="#0F4731" />
        <polygon points="36,36 10,82 62,82" fill="#0B3927" />
        <polygon points="36,58 6,108 66,108" fill="#082C1E" />
        <rect x="31" y="108" width="10" height="10" fill="#4A3222" />
        {/* Snow tips */}
        <path d="M36 16 L26 34 Q36 30 46 34 Z" fill="#F4F7FA" fillOpacity="0.88" />
        <path d="M22 46 Q36 42 50 46 L54 54 Q36 48 18 54 Z" fill="#F4F7FA" fillOpacity="0.72" />
        <path d="M16 72 Q36 67 56 72 L60 80 Q36 74 12 80 Z" fill="#F4F7FA" fillOpacity="0.58" />
        {/* Tree topper star & tiny glowing ornaments */}
        <circle cx="36" cy="14" r="3" fill="#F8E496" className="ukg-star-shimmer" />
        <circle cx="28" cy="52" r="2.2" fill="#E0464E" />
        <circle cx="44" cy="68" r="2.2" fill="#F8E496" />
        <circle cx="26" cy="88" r="2.2" fill="#F8E496" />
        <circle cx="46" cy="96" r="2.2" fill="#E0464E" />

        {/* Secondary smaller pine */}
        <polygon points="84,48 68,78 100,78" fill="#134E36" />
        <polygon points="84,66 64,104 104,104" fill="#0B3927" />
        <rect x="80" y="104" width="8" height="12" fill="#4A3222" />
        <path d="M84 48 L76 62 Q84 58 92 62 Z" fill="#F4F7FA" fillOpacity="0.8" />
        <circle cx="84" cy="46" r="2.2" fill="#F8E496" />
        <circle cx="78" cy="88" r="1.8" fill="#E0464E" />
        <circle cx="91" cy="76" r="1.8" fill="#F8E496" />
      </svg>

      <svg
        viewBox="0 0 120 120"
        fill="none"
        className="hidden sm:block absolute bottom-6 right-2 md:right-8 w-20 md:w-28 h-auto opacity-65 dark:opacity-80 -scale-x-100"
      >
        <polygon points="36,16 14,56 58,56" fill="#0F4731" />
        <polygon points="36,36 10,82 62,82" fill="#0B3927" />
        <polygon points="36,58 6,108 66,108" fill="#082C1E" />
        <rect x="31" y="108" width="10" height="10" fill="#4A3222" />
        <path d="M36 16 L26 34 Q36 30 46 34 Z" fill="#F4F7FA" fillOpacity="0.88" />
        <path d="M22 46 Q36 42 50 46 L54 54 Q36 48 18 54 Z" fill="#F4F7FA" fillOpacity="0.72" />
        <path d="M16 72 Q36 67 56 72 L60 80 Q36 74 12 80 Z" fill="#F4F7FA" fillOpacity="0.58" />
        <circle cx="36" cy="14" r="3" fill="#F8E496" className="ukg-star-shimmer" />
        <circle cx="28" cy="52" r="2.2" fill="#E0464E" />
        <circle cx="44" cy="68" r="2.2" fill="#F8E496" />
        <circle cx="26" cy="88" r="2.2" fill="#F8E496" />
        <circle cx="46" cy="96" r="2.2" fill="#E0464E" />

        <polygon points="84,48 68,78 100,78" fill="#134E36" />
        <polygon points="84,66 64,104 104,104" fill="#0B3927" />
        <rect x="80" y="104" width="8" height="12" fill="#4A3222" />
        <path d="M84 48 L76 62 Q84 58 92 62 Z" fill="#F4F7FA" fillOpacity="0.8" />
        <circle cx="84" cy="46" r="2.2" fill="#F8E496" />
        <circle cx="78" cy="88" r="1.8" fill="#E0464E" />
        <circle cx="91" cy="76" r="1.8" fill="#F8E496" />
      </svg>
    </div>
  );
};

/**
 * Compact festive holly & bauble accent for the top corners of the Mobile App Home hero area.
 */
export const MobileHomeChristmasDecor: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 right-0 h-14 overflow-hidden z-10 select-none"
    >
      {/* Left pine corner sprig */}
      <svg viewBox="0 0 110 56" fill="none" className="absolute top-0 left-0 w-[86px] h-auto opacity-90">
        <path d="M-2 2 Q28 10 64 26 Q86 34 102 28" stroke="#134E36" strokeWidth="3.2" strokeLinecap="round" />
        {['M10 6 L6 18', 'M22 10 L18 22', 'M34 14 L30 26', 'M48 20 L44 31', 'M62 24 L60 35', 'M78 28 L80 37'].map(
          (d, i) => (
            <path key={i} d={d} stroke={i % 2 === 0 ? '#1C6B49' : '#268057'} strokeWidth="2" strokeLinecap="round" />
          )
        )}
        <circle cx="24" cy="14" r="3" fill="#D1363E" />
        <circle cx="29.5" cy="16.5" r="2.6" fill="#E34B52" />
        <circle cx="64" cy="24" r="2.4" fill="#F2CB61" />
      </svg>
      {/* Right pine corner sprig */}
      <svg viewBox="0 0 110 56" fill="none" className="absolute top-0 right-0 w-[86px] h-auto opacity-90 -scale-x-100">
        <path d="M-2 2 Q28 10 64 26 Q86 34 102 28" stroke="#134E36" strokeWidth="3.2" strokeLinecap="round" />
        {['M10 6 L6 18', 'M22 10 L18 22', 'M34 14 L30 26', 'M48 20 L44 31', 'M62 24 L60 35', 'M78 28 L80 37'].map(
          (d, i) => (
            <path key={i} d={d} stroke={i % 2 === 0 ? '#1C6B49' : '#268057'} strokeWidth="2" strokeLinecap="round" />
          )
        )}
        <circle cx="24" cy="14" r="3" fill="#D1363E" />
        <circle cx="29.5" cy="16.5" r="2.6" fill="#E34B52" />
        <circle cx="64" cy="24" r="2.4" fill="#F2CB61" />
      </svg>
    </div>
  );
};

/**
 * Tiny shimmering North Star emblem placed gently above the hero wordmark.
 */
export const ChristmasHeroStar: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-2 mb-1 sm:mb-1.5 pointer-events-none select-none">
      <span className="w-6 sm:w-10 h-px bg-gradient-to-r from-transparent to-[#E5C158]/70" />
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="ukg-star-shimmer">
        <path
          d="M12 1.5 L14.1 9.1 L22 12 L14.1 14.9 L12 22.5 L9.9 14.9 L2 12 L9.9 9.1 Z"
          fill="url(#ukgXmasStarGrad)"
        />
        <defs>
          <linearGradient id="ukgXmasStarGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF5C8" />
            <stop offset="55%" stopColor="#E5C158" />
            <stop offset="100%" stopColor="#C28F3A" />
          </linearGradient>
        </defs>
      </svg>
      <span className="w-6 sm:w-10 h-px bg-gradient-to-l from-transparent to-[#E5C158]/70" />
    </div>
  );
};
