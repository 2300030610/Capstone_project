import React from 'react';
import { Search, Database, Layers, CheckCircle2 } from 'lucide-react';

export default function Header({ searchFilter, setSearchFilter }) {
  return (
    <header style={{
      height: 'var(--header-height)',
      borderBottom: '1px solid var(--bg-card-border)',
      backgroundColor: 'rgba(11, 15, 25, 0.7)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 90
    }}>
      {/* Search Input */}
      <div style={{ position: 'relative', width: '360px' }}>
        <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
        <input
          type="text"
          placeholder="Search metrics, executions, queries..."
          value={searchFilter || ''}
          onChange={(e) => setSearchFilter && setSearchFilter(e.target.value)}
          className="form-input"
          style={{ paddingLeft: '2.5rem', fontSize: '0.85rem', height: '40px' }}
        />
      </div>

      {/* System Quick Context Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <Database size={15} color="var(--accent-cyan)" />
          <span>MySQL Database: <strong style={{ color: '#fff' }}>Connected</strong></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          <Layers size={15} color="var(--accent-purple)" />
          <span>Node Sync: <strong style={{ color: '#fff' }}>Block 18,100,000</strong></span>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.35rem 0.75rem',
          borderRadius: '9999px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          color: 'var(--success)',
          fontSize: '0.78rem',
          fontWeight: 600
        }}>
          <CheckCircle2 size={13} />
          <span>Engine Active</span>
        </div>
      </div>
    </header>
  );
}
