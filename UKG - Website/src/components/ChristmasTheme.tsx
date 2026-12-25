import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Single master switch for the seasonal lite Christmas theme.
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
}

const SNOWFLAKES: FlakeSpec[] = [
  { left: '4%',  size: 4, delay: '-1s',  duration: '13s', opacity: 0.65 },
  { left: '11%', size: 3, delay: '-6s',  duration: '16s', opacity: 0.50 },
  { left: '18%', size: 5, delay: '-3s',  duration: '11s', opacity: 0.70 },
  { left: '25%', size: 3, delay: '-9s',  duration: '18s', opacity: 0.45, desktopOnly: true },
  { left: '32%', size: 4, delay: '-2s',  duration: '14s', opacity: 0.62 },
  { left: '39%', size: 3, delay: '-7s',  duration: '15s', opacity: 0.52, desktopOnly: true },
  { left: '46%', size: 5, delay: '-4s',  duration: '12s', opacity: 0.68 },
  { left: '53%', size: 3, delay: '-10s', duration: '17s', opacity: 0.48 },
  { left: '60%', size: 4, delay: '-5s',  duration: '13s', opacity: 0.60, desktopOnly: true },
  { left: '67%', size: 3, delay: '-1s',  duration: '16s', opacity: 0.50 },
  { left: '74%', size: 5, delay: '-8s',  duration: '12s', opacity: 0.66 },
  { left: '81%', size: 3, delay: '-3s',  duration: '15s', opacity: 0.52, desktopOnly: true },
  { left: '88%', size: 4, delay: '-6s',  duration: '14s', opacity: 0.62 },
  { left: '94%', size: 3, delay: '-11s', duration: '17s', opacity: 0.48 },
];

const BULB_COLORS = ['#F8E496', '#D94B4B', '#FFFFFF', '#2F9E6B'];

const CHRISTMAS_CSS = `
  @keyframes ukgSnowFall {
    0% {
      transform: translate3d(0, -16px, 0);
      opacity: 0;
    }
    10% {
      opacity: var(--ukg-flake-opacity, 0.6);
    }
    50% {
      transform: translate3d(14px, 50vh, 0);
    }
    90% {
      opacity: var(--ukg-flake-opacity, 0.6);
    }
    100% {
      transform: translate3d(-10px, 102vh, 0);
      opacity: 0;
    }
  }

  @keyframes ukgLightTwinkle {
    0%, 100% {
      opacity: 0.48;
      transform: scale(0.92);
    }
    50% {
      opacity: 1;
      transform: scale(1.08);
    }
  }

  .ukg-snowflake {
    position: absolute;
    top: -12px;
    border-radius: 9999px;
    background: rgba(255, 255, 255, 0.92);
    box-shadow: 0 0 6px rgba(14, 58, 43, 0.22);
    animation: ukgSnowFall linear infinite;
    will-change: transform, opacity;
  }

  .dark .ukg-snowflake {
    background: rgba(255, 252, 245, 0.88);
    box-shadow: 0 0 6px rgba(255, 250, 235, 0.35);
  }

  .ukg-xmas-bulb {
    animation: ukgLightTwinkle ease-in-out infinite;
    will-change: opacity, transform;
  }

  @media (prefers-reduced-motion: reduce) {
    .ukg-snowflake {
      display: none !important;
    }
    .ukg-xmas-bulb {
      animation: none !important;
      opacity: 0.9 !important;
      transform: none !important;
    }
  }
`;

export const ChristmasLightsBar: React.FC = () => {
  if (!ENABLE_CHRISTMAS_THEME) return null;

  const bulbCount = 24;
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[10px] z-[70] pointer-events-none overflow-hidden select-none"
    >
      {/* Delicate arched top wire */}
      <div className="w-full h-[1px] bg-gradient-to-r from-[#8E725E]/30 via-[#E5C158]/55 to-[#8E725E]/30" />
      <div className="w-full flex items-start justify-around px-1">
        {Array.from({ length: bulbCount }).map((_, idx) => {
          const color = BULB_COLORS[idx % BULB_COLORS.length];
          const delay = `${((idx % 5) * 0.45).toFixed(2)}s`;
          const duration = `${(2.4 + (idx % 3) * 0.55).toFixed(2)}s`;
          const isEven = idx % 2 === 0;
          return (
            <span
              key={idx}
              className={`ukg-xmas-bulb flex flex-col items-center shrink-0 ${
                idx % 2 === 1 ? 'hidden sm:flex' : 'flex'
              }`}
              style={{
                animationDelay: delay,
                animationDuration: duration,
              }}
            >
              <span
                className="w-[1px] bg-[#C2A691]/55"
                style={{ height: isEven ? '2.5px' : '4px' }}
              />
              <span
                className="w-[5px] h-[6px] rounded-full"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 6px ${color}`,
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
          className={`ukg-snowflake ${flake.desktopOnly ? 'hidden sm:block' : 'block'}`}
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--ukg-flake-opacity': flake.opacity,
            } as React.CSSProperties
          }
        />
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

interface ChristmasGreetingPillProps {
  compact?: boolean;
}

export const ChristmasGreetingPill: React.FC<ChristmasGreetingPillProps> = ({
  compact = false,
}) => {
  const { isHindi } = useLanguage();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('ukg_xmas_banner_dismissed') === '1';
    } catch {
      return false;
    }
  });

  if (!ENABLE_CHRISTMAS_THEME || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem('ukg_xmas_banner_dismissed', '1');
    } catch {}
  };

  return (
    <div className={compact ? 'px-4' : 'mb-2.5 sm:mb-3 flex justify-center'}>
      <div
        className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#082B1E] via-[#103D2D] to-[#2B1418] text-[#FAF8F2] border border-[#E5C158]/55 shadow-sm ${
          compact
            ? 'w-full justify-between px-3 py-1.5 text-[11px]'
            : 'px-3.5 py-1 text-[10.5px] sm:text-[11px]'
        }`}
      >
        <span className="inline-flex items-center gap-1.5 min-w-0">
          {/* Tiny subtle holly berry ornament */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <path d="M8 2 L12.5 11.5 H3.5 Z" fill="#2A7B57" stroke="#E5C158" strokeWidth="0.9" strokeLinejoin="round" />
            <circle cx="8" cy="2" r="1.2" fill="#F8E496" />
            <circle cx="6.6" cy="7.5" r="1" fill="#E05353" />
            <circle cx="9.4" cy="9.2" r="1" fill="#F8E496" />
            <rect x="7.1" y="11.5" width="1.8" height="2.4" rx="0.4" fill="#A67C52" />
          </svg>
          <span className="font-bold tracking-wide text-[#F8E496] whitespace-nowrap">
            {isHindi ? 'मैरी क्रिसमस' : 'Merry Christmas'}
          </span>
          <span className="text-emerald-100/80 truncate">
            {isHindi ? '• यूकेजी की ओर से शुभकामनाएं' : '• Warm Holiday Wishes from UKG'}
          </span>
        </span>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label={isHindi ? 'बंद करें' : 'Dismiss holiday greeting'}
          className="p-0.5 rounded-full text-[#F8E496]/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
