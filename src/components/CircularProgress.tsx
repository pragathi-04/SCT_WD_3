import React from 'react';

interface CircularProgressProps {
  value: number; // 0 to 100
  size?: number; // width and height in px
  strokeWidth?: number;
  primaryColorClass?: string; // Tailwind stroke color class
  trailColorClass?: string;
  innerLabel?: string;
  children?: React.ReactNode;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  size = 120,
  strokeWidth = 10,
  primaryColorClass = 'stroke-indigo-500',
  trailColorClass = 'stroke-zinc-800',
  innerLabel,
  children
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  // Guard values
  const safeValue = Math.min(Math.max(value, 0), 100);
  const strokeDashoffset = circumference - (safeValue / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background track circle */}
        <circle
          className={trailColorClass}
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Animated dynamic circle */}
        <circle
          className={`${primaryColorClass} transition-all duration-300 ease-out`}
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      {/* Centered label layer */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children ? (
          children
        ) : (
          <>
            <span className="text-2xl font-extrabold font-mono tracking-tight">
              {Math.round(safeValue)}%
            </span>
            {innerLabel && (
              <span className="text-[10px] uppercase text-zinc-400 font-mono tracking-widest mt-0.5">
                {innerLabel}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
};
