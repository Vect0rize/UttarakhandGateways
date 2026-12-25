import React, { useState } from 'react';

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
  { left: '3%',  size: 4, delay: '-1.0s', duration: '12s', opacity: 0.72 },
  { left: '8%',  size: 5, delay: '-5.5s', duration: '15s', opacity: 0.56, desktopOnly: true },
  { left: '12%', size: 3, delay: '-3.2s', duration: '14s', opacity: 0.64 },
  { left: '17%', size: 5, delay: '-8.0s', duration: '11s', opacity: 0.78, star: true },
  { left: '22%', size: 3, delay: '-2.1s', duration: '17s', opacity: 0.52 },
  { left: '27%', size: 5, delay: '-6.8s', duration: '13s', opacity: 0.60, desktopOnly: true },
  { left: '32%', size: 4, delay: '-9.4s', duration: '15s', opacity: 0.66 },
  { left: '37%', size: 3, delay: '-1.7s', duration: '16s', opacity: 0.50, desktopOnly: true },
  { left: '42%', size: 5, delay: '-4.6s', duration: '12s', opacity: 0.74 },
  { left: '48%', size: 6, delay: '-2.8s', duration: '11s', opacity: 0.72, star: true },
  { left: '53%', size: 3, delay: '-7.3s', duration: '16s', opacity: 0.54 },
  { left: '59%', size: 4, delay: '-5.0s', duration: '13s', opacity: 0.66, desktopOnly: true },
  { left: '64%', size: 5, delay: '-0.8s', duration: '12s', opacity: 0.74 },
  { left: '69%', size: 3, delay: '-9.1s', duration: '17s', opacity: 0.50 },
  { left: '74%', size: 4, delay: '-6.2s', duration: '11s', opacity: 0.72, star: true },
  { left: '79%', size: 3, delay: '-11.0s', duration: '15s', opacity: 0.55, desktopOnly: true },
  { left: '84%', size: 5, delay: '-2.4s', duration: '13s', opacity: 0.70 },
  { left: '89%', size: 4, delay: '-8.5s', duration: '12s', opacity: 0.68 },
  { left: '94%', size: 5, delay: '-4.1s', duration: '16s', opacity: 0.58 },
];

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
      transform: translate3d(16px, 50vh, 0) rotate(120deg);
    }
    92% {
      opacity: var(--ukg-flake-opacity, 0.7);
    }
    100% {
      transform: translate3d(-12px, 103vh, 0) rotate(240deg);
      opacity: 0;
    }
  }

  @keyframes ukgTreeTwinkle {
    0%, 100% {
      opacity: 0.42;
      transform: scale(0.88);
    }
    50% {
      opacity: 1;
      transform: scale(1.18);
    }
  }

  @keyframes ukgTreeShake {
    0%   { transform: rotate(0deg); }
    20%  { transform: rotate(-6deg); }
    45%  { transform: rotate(5deg); }
    70%  { transform: rotate(-3deg); }
    88%  { transform: rotate(1.5deg); }
    100% { transform: rotate(0deg); }
  }

  @keyframes ukgStarPulse {
    0%, 100% {
      opacity: 0.8;
      transform: scale(0.92);
    }
    50% {
      opacity: 1;
      transform: scale(1.1);
    }
  }

  @keyframes ukgPomSway {
    0%, 100% { transform: rotate(-2.5deg); }
    50% { transform: rotate(2.5deg); }
  }

  @keyframes ukgSparkBurst {
    0% {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
    100% {
      opacity: 0;
      transform: translate3d(var(--sx), var(--sy), 0) scale(0.2);
    }
  }

  .ukg-snowflake {
    position: absolute;
    top: -14px;
    border-radius: 9999px;
    background: radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(235,245,255,0.75) 100%);
    box-shadow: 0 0 6px rgba(14, 58, 43, 0.24);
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
    text-shadow: 0 0 5px rgba(14, 58, 43, 0.30);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    line-height: 1;
  }

  .dark .ukg-snowflake-star {
    color: rgba(255, 252, 240, 0.95);
    text-shadow: 0 0 6px rgba(248, 228, 150, 0.5);
  }

  .ukg-tree-bulb {
    transform-origin: center;
    transform-box: fill-box;
    animation: ukgTreeTwinkle 1.9s ease-in-out infinite;
  }

  .ukg-tree-star {
    transform-origin: center;
    transform-box: fill-box;
    animation: ukgStarPulse 2.4s ease-in-out infinite;
  }

  .ukg-tree-shake {
    transform-origin: 50% 92%;
    animation: ukgTreeShake 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .ukg-hat-sway {
    transform-origin: 42% 88%;
    animation: ukgPomSway 3.6s ease-in-out infinite;
  }

  .ukg-spark-dot {
    animation: ukgSparkBurst 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .ukg-snowflake { display: none !important; }
    .ukg-tree-bulb, .ukg-tree-star, .ukg-tree-shake, .ukg-hat-sway, .ukg-spark-dot {
      animation: none !important;
      transform: none !important;
      opacity: 1 !important;
    }
  }
`;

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

/**
 * Only renders the gentle snowfall globally (keeps the rest of the site clean).
 */
export const ChristmasThemeOverlay: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <>
      <style>{CHRISTMAS_CSS}</style>
      <ChristmasSnowfall />
    </>
  );
};

/**
 * Playful plush Santa hat tilted cleanly on top of the "U" in "Uttarakhand".
 */
export const HeroSantaHat: React.FC<{ mini?: boolean }> = ({ mini = false }) => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      aria-hidden="true"
      className={`ukg-hat-sway pointer-events-none select-none absolute ${
        mini
          ? '-top-[10px] -left-[7px] w-[19px] h-[16px]'
          : '-top-[15px] -left-[10px] min-[375px]:-top-[17px] min-[375px]:-left-[11px] sm:-top-[26px] sm:-left-[18px] md:-top-[32px] md:-left-[22px] lg:-top-[36px] lg:-left-[25px] w-[26px] h-[21px] min-[375px]:w-[30px] min-[375px]:h-[24px] sm:w-[46px] sm:h-[38px] md:w-[56px] md:h-[46px] lg:w-[64px] lg:h-[52px]'
      }`}
    >
      <defs>
        <linearGradient id="ukgHatRed" x1="12" y1="8" x2="48" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EB4A52" />
          <stop offset="55%" stopColor="#C92B34" />
          <stop offset="100%" stopColor="#8E1920" />
        </linearGradient>
      </defs>
      {/* Draped crimson hat body */}
      <path
        d="M8 38 C10 18, 22 6, 38 11 C46 13.5, 51 21, 54 27 C49 23, 44 21, 39 24 C38 29, 39 34, 38 38 Z"
        fill="url(#ukgHatRed)"
      />
      {/* Subtle velvet highlight */}
      <path
        d="M15 30 C17 18, 24 12, 33 13"
        stroke="#FF9EA3"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Plush white fur brim */}
      <rect x="4" y="34" width="38" height="10" rx="5" fill="#F8FAFC" stroke="#D7E0E8" strokeWidth="1" />
      <circle cx="11" cy="39" r="3.2" fill="#FFFFFF" />
      <circle cx="23" cy="39.5" r="3.5" fill="#FFFFFF" />
      <circle cx="35" cy="39" r="3.2" fill="#FFFFFF" />
      {/* Fluffy pom-pom */}
      <circle cx="54.5" cy="27.5" r="6" fill="#F8FAFC" stroke="#D7E0E8" strokeWidth="1" />
      <circle cx="52.8" cy="25.8" r="2.2" fill="#FFFFFF" />
    </svg>
  );
};

/**
 * Delicate sculpted Himalayan snow caps resting along the upper contour of hero text.
 */
export const HeroTextSnowCap: React.FC<{ variant?: 'left' | 'right' }> = ({ variant = 'left' }) => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  return (
    <svg
      viewBox="0 0 180 18"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-[3px] sm:-top-[5px] left-1 right-1 h-[7px] sm:h-[11px] md:h-[13px] w-[calc(100%-8px)] opacity-90"
    >
      {variant === 'left' ? (
        <path
          d="M6 12 Q18 3 34 9 Q46 13 58 6 Q74 1 92 9 Q106 14 122 5 Q140 1 156 8 Q166 13 176 9 L176 15 Q162 17 148 14 Q128 17 110 14 Q86 18 62 13 Q36 17 12 15 Z"
          fill="#F6F9FC"
        />
      ) : (
        <path
          d="M4 11 Q22 2 42 8 Q58 13 78 5 Q96 1 116 9 Q136 14 156 6 Q168 3 176 10 L176 15 Q158 17 140 14 Q112 18 84 14 Q52 17 22 14 Z"
          fill="#F6F9FC"
        />
      )}
    </svg>
  );
};

const LIGHT_MODES = [
  { name: 'Warm Gold',       colors: ['#FFF4BA', '#E5C158', '#FFD97A', '#FFFFFF'] },
  { name: 'Classic Festive', colors: ['#F04A52', '#F8E496', '#33C784', '#FFFFFF'] },
  { name: 'Himalayan Frost', colors: ['#A8E6FF', '#FFFFFF', '#D6ECFF', '#E5C158'] },
];

const BULB_COORDS = [
  { x: 25, y: 27, d: '0.0s' },
  { x: 36, y: 31, d: '0.4s' },
  { x: 21, y: 42, d: '0.8s' },
  { x: 32, y: 45, d: '1.2s' },
  { x: 42, y: 42, d: '0.2s' },
  { x: 17, y: 58, d: '0.6s' },
  { x: 29, y: 61, d: '1.0s' },
  { x: 41, y: 59, d: '1.4s' },
  { x: 47, y: 63, d: '0.3s' },
];

const SPARKS = [
  { sx: '-24px', sy: '-20px', color: '#FFF4BA' },
  { sx: '24px',  sy: '-22px', color: '#E5C158' },
  { sx: '-28px', sy: '4px',   color: '#F04A52' },
  { sx: '28px',  sy: '6px',   color: '#A8E6FF' },
  { sx: '0px',   sy: '-30px', color: '#FFFFFF' },
  { sx: '-14px', sy: '-28px', color: '#33C784' },
  { sx: '16px',  sy: '-26px', color: '#FFF4BA' },
];

/**
 * Innovative interactive snow-dusted alpine Christmas tree.
 * Click/tap to gently shake it, emit sparkles, and cycle its twinkling light mode!
 */
export const InteractiveChristmasTree: React.FC<{ mini?: boolean; inlineLetter?: boolean }> = ({
  mini = false,
  inlineLetter = false,
}) => {
  const [modeIdx, setModeIdx] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  if (!ENABLE_CHRISTMAS_THEME) {
    return inlineLetter ? <>t</> : null;
  }

  const mode = LIGHT_MODES[modeIdx];

  const handleInteract = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setModeIdx((prev) => (prev + 1) % LIGHT_MODES.length);
    setBurstKey((prev) => prev + 1);
  };

  return (
    <span
      role="button"
      tabIndex={0}
      onClick={handleInteract}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleInteract(e);
        }
      }}
      title={`Tap tree to change lights (${mode.name})`}
      aria-label={`t (interactive Christmas tree — current lights: ${mode.name})`}
      className={`relative inline-flex items-baseline justify-center shrink-0 cursor-pointer select-none focus:outline-none group ${
        inlineLetter
          ? mini
            ? 'w-[0.76em] h-[0.95em] mx-[0.02em] align-[-0.08em]'
            : 'w-[0.74em] h-[0.98em] mx-[0.02em] align-[-0.09em]'
          : mini
            ? 'w-[22px] h-[27px] ml-1 -mb-[2px]'
            : 'w-[28px] h-[36px] min-[375px]:w-[32px] min-[375px]:h-[41px] sm:w-[48px] sm:h-[60px] md:w-[58px] md:h-[72px] lg:w-[68px] lg:h-[84px] ml-0.5 sm:ml-1.5 -mb-0.5 sm:-mb-1'
      }`}
    >
      {inlineLetter && <span className="sr-only">t</span>}
      {/* Sparkle burst on click/tap */}
      {burstKey > 0 && (
        <span key={burstKey} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[45%]">
          {SPARKS.map((sp, idx) => (
            <span
              key={idx}
              className="ukg-spark-dot absolute w-1.5 h-1.5 rounded-full"
              style={
                {
                  backgroundColor: sp.color,
                  boxShadow: `0 0 6px ${sp.color}`,
                  '--sx': sp.sx,
                  '--sy': sp.sy,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      )}

      <svg
        key={burstKey > 0 ? `shake-${burstKey}` : 'idle'}
        viewBox="0 0 64 82"
        fill="none"
        className={`w-full h-full overflow-visible drop-shadow-[0_4px_10px_rgba(3,45,31,0.35)] transition-transform duration-200 group-hover:scale-105 ${
          burstKey > 0 ? 'ukg-tree-shake' : ''
        }`}
      >
        <defs>
          <linearGradient id={`ukgPineTierTop-${mini ? 'm' : 'h'}`} x1="32" y1="14" x2="32" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1D7A52" />
            <stop offset="100%" stopColor="#0E4A32" />
          </linearGradient>
          <linearGradient id={`ukgPineTierMid-${mini ? 'm' : 'h'}`} x1="32" y1="28" x2="32" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#176644" />
            <stop offset="100%" stopColor="#0A3A27" />
          </linearGradient>
          <linearGradient id={`ukgPineTierLow-${mini ? 'm' : 'h'}`} x1="32" y1="42" x2="32" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#125438" />
            <stop offset="100%" stopColor="#072D1E" />
          </linearGradient>
          <linearGradient id={`ukgTreeStarGrad-${mini ? 'm' : 'h'}`} x1="25" y1="2" x2="39" y2="18" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF8D2" />
            <stop offset="55%" stopColor="#E5C158" />
            <stop offset="100%" stopColor="#B8862D" />
          </linearGradient>
        </defs>

        {/* Ground snow mound */}
        <ellipse cx="32" cy="76" rx="22" ry="4.5" fill="#F2F6FA" fillOpacity="0.88" />
        {/* Trunk */}
        <rect x="27.5" y="67" width="9" height="10" rx="1.8" fill="#5D3E29" />

        {/* Lower pine tier */}
        <path d="M32 41 L8 69 Q32 73 56 69 Z" fill={`url(#ukgPineTierLow-${mini ? 'm' : 'h'})`} />
        <path d="M16 61 Q32 58 48 61 L51 66 Q32 62 13 66 Z" fill="#F4F8FB" fillOpacity="0.34" />
        {/* Middle pine tier */}
        <path d="M32 27 L12 52 Q32 56 52 52 Z" fill={`url(#ukgPineTierMid-${mini ? 'm' : 'h'})`} />
        <path d="M19 45 Q32 42 45 45 L48 49 Q32 46 16 49 Z" fill="#F4F8FB" fillOpacity="0.45" />
        {/* Top pine tier */}
        <path d="M32 14 L17 36 Q32 39 47 36 Z" fill={`url(#ukgPineTierTop-${mini ? 'm' : 'h'})`} />
        {/* Top snow cap */}
        <path d="M32 14 L24 25 Q32 22 40 25 Z" fill="#F8FBFE" fillOpacity="0.88" />

        {/* Delicate golden garland swoops */}
        <path d="M21 31 Q32 36 42 30" stroke="#E5C158" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M16 47 Q32 53 47 45" stroke="#E5C158" strokeOpacity="0.65" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        <path d="M12 62 Q32 69 51 61" stroke="#E5C158" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" fill="none" />

        {/* Twinkling fairy-light bulbs (color-cycled on tap!) */}
        {BULB_COORDS.map((b, i) => {
          const col = mode.colors[i % mode.colors.length];
          return (
            <g key={`${modeIdx}-${i}`}>
              <circle cx={b.x} cy={b.y} r={mini ? '3.4' : '4.2'} fill={col} fillOpacity="0.28" className="ukg-tree-bulb" style={{ animationDelay: b.d }} />
              <circle cx={b.x} cy={b.y} r={mini ? '1.9' : '2.2'} fill={col} className="ukg-tree-bulb" style={{ animationDelay: b.d }} />
            </g>
          );
        })}

        {/* Glowing North Star topper */}
        <g className="ukg-tree-star">
          <circle cx="32" cy="10" r="8" fill="#FFF2B2" fillOpacity="0.24" />
          <path
            d="M32 1.5 L34.2 7.8 L40.5 10 L34.2 12.2 L32 18.5 L29.8 12.2 L23.5 10 L29.8 7.8 Z"
            fill={`url(#ukgTreeStarGrad-${mini ? 'm' : 'h'})`}
          />
        </g>
      </svg>
    </span>
  );
};
