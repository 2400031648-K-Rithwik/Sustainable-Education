import React from 'react';

export default function AdminStatCard({ title, value, icon: Icon, trend }) {
  return (
    <div className="stat-card glass-panel flex-center" style={{ justifyContent: 'flex-start', padding: '1.5rem', gap: '1rem' }}>
      <div className="stat-icon flex-center" style={{ 
        width: '48px', height: '48px', 
        borderRadius: '12px', 
        background: 'rgba(18, 183, 106, 0.1)',
        color: 'var(--color-primary)'
      }}>
        <Icon size={24} />
      </div>
      <div className="stat-info">
        <h4 className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>{title}</h4>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
          <span style={{ fontSize: '1.75rem', fontWeight: 700 }}>{value}</span>
          {trend && (
            <span style={{ fontSize: '0.875rem', color: trend > 0 ? 'var(--color-primary)' : 'var(--color-secondary)' }}>
              {trend > 0 ? '+' : ''}{trend}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
