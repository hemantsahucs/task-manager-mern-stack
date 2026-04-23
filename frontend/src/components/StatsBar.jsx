import React from 'react';

export default function StatsBar({ stats, loading }) {
  const items = [
    { label: 'Total Tasks', value: stats?.total ?? 0, icon: '📋', color: 'blue' },
    { label: 'Completed', value: stats?.completed ?? 0, icon: '✅', color: 'green' },
    { label: 'Pending', value: stats?.pending ?? 0, icon: '⏳', color: 'yellow' },
    { label: 'Overdue', value: stats?.overdue ?? 0, icon: '🔥', color: 'red' },
  ];

  return (
    <div className="stats-grid">
      {items.map((item) => (
        <div className="stat-card" key={item.label}>
          <div className={`stat-icon ${item.color}`}>{item.icon}</div>
          <div>
            <div className="stat-value">
              {loading ? '—' : item.value}
            </div>
            <div className="stat-label">{item.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
