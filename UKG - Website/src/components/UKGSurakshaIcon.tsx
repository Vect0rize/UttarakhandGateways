import React, { useId } from 'react';

interface UKGSurakshaIconProps {
  className?: string;
  title?: string;
}

/**
 * UKG Suraksha metallic-gold shield icon featuring a gabled house silhouette
 * and a glowing 4-pane window (inspired by the official Suraksha emblem).
 */
export const UKGSurakshaIcon: React.FC<UKGSurakshaIconProps> = ({
  className = 'w-6 h-6',
  title,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const rimGradId = `ukg-suraksha-rim-${uid}`;
  const goldGradId = `ukg-suraksha-gold-${uid}`;
  const winGradId = `ukg-suraksha-win-${uid}`;
  const clipId = `ukg-suraksha-inner-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={rimGradId} x1="12" y1="6" x2="52" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C35C" />
          <stop offset="30%" stopColor="#FFF0A6" />
          <stop offset="55%" stopColor="#D7A93B" />
          <stop offset="85%" stopColor="#F5DC7E" />
          <stop offset="100%" stopColor="#A97D22" />
        </linearGradient>

        <linearGradient id={goldGradId} x1="14" y1="12" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CFA034" />
          <stop offset="38%" stopColor="#FCEB9C" />
          <stop offset="58%" stopColor="#F2D26B" />
          <stop offset="100%" stopColor="#B88B28" />
        </linearGradient>

        <linearGradient id={winGradId} x1="28" y1="30" x2="36" y2="39" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF3B2" />
          <stop offset="50%" stopColor="#E5BD51" />
          <stop offset="100%" stopColor="#BA8D2A" />
        </linearGradient>

        <clipPath id={clipId}>
          <path d="M32 10.5C26.4 13.6 19.6 15.1 14.3 15.6V30.4C14.3 41.2 21.8 49.4 32 54C42.2 49.4 49.7 41.2 49.7 30.4V15.6C44.4 15.1 37.6 13.6 32 10.5Z" />
        </clipPath>
      </defs>

      {/* Outer Metallic Gold Shield */}
      <path
        d="M32 5.5C25.2 9.2 17.2 11 10.5 11.6V30.6C10.5 43.9 19.6 54.1 32 59.5C44.4 54.1 53.5 43.9 53.5 30.6V11.6C46.8 11 38.8 9.2 32 5.5Z"
        fill={`url(#${rimGradId})`}
      />

      {/* Dark Bevel Inset Separating Outer Rim from Inner Shield */}
      <path
        d="M32 8.7C26 12 18.8 13.6 12.8 14.1V30.5C12.8 42.3 20.9 51.3 32 56.3C43.1 51.3 51.2 42.3 51.2 30.5V14.1C45.2 13.6 38 12 32 8.7Z"
        fill="#061D15"
      />

      {/* Inner Shield Field (Gold Top + Dark House Silhouette) */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="10" y="9" width="44" height="47" fill={`url(#${goldGradId})`} />

        {/* Dark Gabled House Silhouette */}
        <path
          d="M11 56V37.2H20.4V35.2H16.2L32 21.3L47.8 35.2H43.6V37.2H53V56H11Z"
          fill="#061D15"
        />

        {/* Crisp Roof Overhang Cutout Polish */}
        <path
          d="M19.8 36.4H21.8V56H42.2V36.4H44.2"
          fill="#061D15"
        />

        {/* Subtle Dark Base Band framing the gold inner sides */}
        <rect x="12" y="45" width="40" height="12" fill="#061D15" />

        {/* Glowing 4-Pane Gold Window */}
        <g fill={`url(#${winGradId})`}>
          <rect x="28.3" y="30.6" width="3.1" height="3.1" rx="0.35" />
          <rect x="32.6" y="30.6" width="3.1" height="3.1" rx="0.35" />
          <rect x="28.3" y="34.9" width="3.1" height="3.1" rx="0.35" />
          <rect x="32.6" y="34.9" width="3.1" height="3.1" rx="0.35" />
        </g>
      </g>
    </svg>
  );
};
