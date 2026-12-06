import { useId } from 'react';

interface AppLogoProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

export function AppLogo({ size = 32, animated = false, className = '' }: AppLogoProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `logo-bg-${uid}`;
  const rimId = `logo-rim-${uid}`;
  const pathId = `logo-path-${uid}`;
  const glowId = `logo-glow-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={bgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16233E" />
          <stop offset="100%" stopColor="#090E1A" />
        </linearGradient>
        <linearGradient id={rimId} x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#818CF8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={pathId} x1="16" y1="45" x2="48" y2="19" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
        <radialGradient id={glowId} cx="48" cy="19" r="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rounded obsidian badge frame */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill={`url(#${bgId})`}
        stroke={`url(#${rimId})`}
        strokeWidth="2"
      />

      {/* Subtle architectural coordinate guide ticks */}
      <path
        d="M16 14V18M48 46V50M14 16H18M46 48H50"
        stroke="#64748B"
        strokeOpacity="0.32"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Soft summit glow behind completed P4 peak */}
      <circle cx="48" cy="19" r="14" fill={`url(#${glowId})`} />

      {/* 4-Stage Ascending Roadmap Path (P1 -> P2 -> P3 -> P4) */}
      <path
        d="M16 45H27C30.3 45 32 42.6 32 39V25C32 21.4 34.4 19 38 19H48"
        stroke={`url(#${pathId})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'preloader-logo-path' : undefined}
      />

      {/* Milestone nodes */}
      <circle
        cx="16"
        cy="45"
        r="4.1"
        fill="#0B1120"
        stroke="#60A5FA"
        strokeWidth="2.4"
        className={animated ? 'preloader-node-1' : undefined}
      />
      <circle
        cx="32"
        cy="39"
        r="3.4"
        fill="#0B1120"
        stroke="#7094FA"
        strokeWidth="2.2"
        className={animated ? 'preloader-node-2' : undefined}
      />
      <circle
        cx="32"
        cy="25"
        r="3.4"
        fill="#0B1120"
        stroke="#818CF8"
        strokeWidth="2.2"
        className={animated ? 'preloader-node-3' : undefined}
      />

      {/* Completed mastery peak node */}
      <g className={animated ? 'preloader-node-4' : undefined}>
        <circle cx="48" cy="19" r="4.9" fill="#34D399" />
        <path
          d="M46.1 19L47.5 20.4L50.1 17.7"
          stroke="#052E22"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
