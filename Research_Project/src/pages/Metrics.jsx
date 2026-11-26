import React, { useState } from 'react';
import { BookOpen, Plus, Search, HelpCircle, Layers } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import AddMetricModal from '../components/AddMetricModal';

export default function Metrics({ metrics, onAddMetric, onBuildQuery }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMetrics = metrics.filter(m =>
    m.metric_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.metric_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <BookOpen color="var(--primary)" /> Metric Definitions
          </h1>
          <p className="page-subtitle">
            Formal mathematical and semantic definitions for blockchain analytical metrics
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="btn btn-primary"
        >
          <Plus size={16} /> Add Metric
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
          <input
            type="text"
            placeholder="Search metric definition by name, semantic text, or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          Showing <strong>{filteredMetrics.length}</strong> of <strong>{metrics.length}</strong> metrics
        </div>
      </div>

      {/* Grid of Metric Cards */}
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        {filteredMetrics.map((metric) => (
          <MetricCard
            key={metric.metric_id}
            metric={metric}
            onViewDetails={(m) => setSelectedMetric(m)}
            onBuildQuery={(m) => onBuildQuery(m)}
          />
        ))}
      </div>

      {/* Detail Modal */}
      {selectedMetric && (
        <div className="modal-overlay" onClick={() => setSelectedMetric(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', borderBottom: '1px solid var(--bg-card-border)', paddingBottom: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 700 }}>{selectedMetric.metric_id}</span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{selectedMetric.metric_name}</h3>
              </div>
              <span className="badge badge-reproducible">Version {selectedMetric.version}</span>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Formal Definition</h4>
              <p style={{ fontSize: '1rem', color: '#fff', background: 'rgba(11,15,25,0.7)', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--accent-cyan)' }}>
                "{selectedMetric.definition}"
              </p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>Description & Scope</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {selectedMetric.description}
              </p>
            </div>

            {selectedMetric.sql_template && (
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.8rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>SQL Template Statement</h4>
                <pre style={{ background: '#05080f', padding: '1rem', borderRadius: '8px', color: '#38bdf8', fontSize: '0.85rem' }}>
                  <code>{selectedMetric.sql_template}</code>
                </pre>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button onClick={() => setSelectedMetric(null)} className="btn btn-secondary">Close</button>
              <button
                onClick={() => {
                  const m = selectedMetric;
                  setSelectedMetric(null);
                  onBuildQuery(m);
                }}
                className="btn btn-primary"
              >
                Build Query With This Metric
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Metric Modal */}
      <AddMetricModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onAddMetric}
      />
    </div>
  );
}
