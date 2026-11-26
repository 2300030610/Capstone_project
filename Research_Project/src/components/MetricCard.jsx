import React from 'react';
import { BookOpen, Tag, Code2, ArrowRight } from 'lucide-react';

export default function MetricCard({ metric, onViewDetails, onBuildQuery }) {
  return (
    <div className="glass-panel glass-panel-hover" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Metric Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            ID: {metric.metric_id}
          </span>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', marginTop: '0.2rem' }}>
            {metric.metric_name}
          </h3>
        </div>
        <span style={{
          padding: '0.2rem 0.6rem',
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(59, 130, 246, 0.12)',
          border: '1px solid rgba(59, 130, 246, 0.25)',
          color: 'var(--primary)',
          fontSize: '0.75rem',
          fontWeight: 600
        }}>
          v{metric.version}
        </span>
      </div>

      {/* Semantic Definition */}
      <div style={{ marginBottom: '1.25rem', flex: 1 }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
          Definition:
        </div>
        <p style={{ fontSize: '0.95rem', color: '#e5e7eb', fontWeight: 500, lineHeight: 1.5, background: 'rgba(11, 15, 25, 0.5)', padding: '0.75rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-cyan)' }}>
          "{metric.definition}"
        </p>
      </div>

      {/* Metric Metadata */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '0.75rem 0',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        marginBottom: '1.25rem',
        fontSize: '0.82rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Tag size={14} color="var(--accent-purple)" />
          <span>Unit: <strong style={{ color: '#fff' }}>{metric.unit}</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <BookOpen size={14} color="var(--accent-cyan)" />
          <span>Ver: <strong style={{ color: '#fff' }}>{metric.version}</strong></span>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
        <button
          onClick={() => onViewDetails(metric)}
          className="btn btn-secondary"
          style={{ flex: 1, padding: '0.6rem', fontSize: '0.82rem' }}
        >
          View Details
        </button>
        <button
          onClick={() => onBuildQuery(metric)}
          className="btn btn-primary"
          style={{ flex: 1, padding: '0.6rem', fontSize: '0.82rem' }}
        >
          Build Query <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
