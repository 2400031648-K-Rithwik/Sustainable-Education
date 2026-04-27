import React from 'react';

export default function ProgressRing({ percentage, size = 120, strokeWidth = 10, label }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="progress-ring-container flex-center" style={{ flexDirection: 'column', gap: '0.5rem' }}>
      <svg height={size} width={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* Background Ring */}
        <circle
          stroke="var(--color-dark-border)"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Foreground Ring */}
        <circle
          stroke="var(--color-primary)"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.8s ease-in-out' }}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Text inside */}
        <text 
          x="50%" 
          y="50%" 
          dy=".3em" 
          textAnchor="middle" 
          fill="var(--color-text-main)"
          style={{ fontSize: '1.5rem', fontWeight: 700, transform: 'rotate(90deg) translateY(-25%) rotate(-90deg)' }}
        >
          {percentage}%
        </text>
      </svg>
      {label && <span className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500 }}>{label}</span>}
    </div>
  );
}
