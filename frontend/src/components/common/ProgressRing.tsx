import React from 'react';

interface ProgressRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  color?: 'emerald' | 'cyan' | 'amber' | 'rose' | 'purple';
  showPercentage?: boolean;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  percentage,
  size = 120,
  strokeWidth = 10,
  label,
  sublabel,
  color = 'cyan',
  showPercentage = true,
}) => {
  const clampedPercentage = Math.max(0, Math.min(100, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (clampedPercentage / 100) * circumference;

  const colorGradients = {
    cyan: { start: '#38bdf8', end: '#0284c7', glow: 'rgba(56, 189, 248, 0.4)' },
    emerald: { start: '#34d399', end: '#059669', glow: 'rgba(52, 211, 153, 0.4)' },
    amber: { start: '#fbbf24', end: '#d97706', glow: 'rgba(251, 191, 36, 0.4)' },
    rose: { start: '#fb7185', end: '#e11d48', glow: 'rgba(251, 113, 133, 0.4)' },
    purple: { start: '#c084fc', end: '#7c3aed', glow: 'rgba(192, 132, 252, 0.4)' },
  }[color];

  const gradientId = `ring-grad-${color}-${size}`;

  return (
    <div className="relative inline-flex items-center justify-center select-none" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colorGradients.start} />
            <stop offset="100%" stopColor={colorGradients.end} />
          </linearGradient>
        </defs>

        {/* Background Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(30, 41, 59, 0.6)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />

        {/* Progress Arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          style={{
            transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
            filter: `drop-shadow(0 0 6px ${colorGradients.glow})`,
          }}
        />
      </svg>

      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {showPercentage && (
          <span className="text-xl font-bold text-white font-mono tracking-tight">
            {clampedPercentage}%
          </span>
        )}
        {label && <span className="text-[10px] font-medium text-slate-400 mt-0.5">{label}</span>}
        {sublabel && <span className="text-[9px] text-slate-500">{sublabel}</span>}
      </div>
    </div>
  );
};
