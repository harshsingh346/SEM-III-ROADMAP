interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  trackClassName?: string;
  label?: string;
  sublabel?: string;
  testId?: string;
}

export function ProgressRing({
  percentage,
  size = 56,
  strokeWidth = 4,
  color,
  trackClassName = 'text-slate-200 dark:text-slate-800',
  label,
  sublabel,
  testId,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className={trackClassName}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-none">
        <span
          data-testid={testId}
          className={`font-mono font-semibold tabular-nums ${
            size >= 110
              ? 'text-2xl sm:text-3xl text-slate-900 dark:text-white'
              : 'text-xs text-slate-900 dark:text-slate-100'
          }`}
        >
          {label ?? `${clamped}%`}
        </span>
        {sublabel && (
          <span className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
