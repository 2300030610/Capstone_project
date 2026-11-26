import React, { useState } from 'react';
import { Sliders, ArrowRightLeft, BookOpen, AlertCircle, TrendingUp } from 'lucide-react';
import SqlViewer from '../components/SqlViewer';

export default function Comparison({ presets }) {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const activePreset = presets[selectedPresetIndex] || presets[0];

  const defA = activePreset.definitionA;
  const defB = activePreset.definitionB;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Sliders color="var(--primary)" /> Metric Semantic Comparison
          </h1>
          <p className="page-subtitle">
            Demonstrate how subtle changes in formal metric definitions lead to divergent analytical outputs on identical blockchain datasets
          </p>
        </div>
      </div>

      {/* Preset Selector */}
      <div className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Select Semantic Comparison Case Study:
        </span>
        <select
          value={selectedPresetIndex}
          onChange={(e) => setSelectedPresetIndex(Number(e.target.value))}
          className="form-select"
          style={{ width: 'auto', flex: 1, fontSize: '0.9rem' }}
        >
          {presets.map((preset, idx) => (
            <option key={idx} value={idx}>
              {preset.title} ({preset.metric_name})
            </option>
          ))}
        </select>
      </div>

      {/* Main Metric Comparison Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        gap: '1.5rem',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        {/* Definition A Card */}
        <div className="glass-panel" style={{ borderTop: '4px solid var(--primary)' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            METRIC DEFINITION A
          </span>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', margin: '0.3rem 0 0.75rem' }}>
            {defA.name}
          </h3>

          <div style={{ background: 'rgba(11, 15, 25, 0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 600 }}>Definition</div>
            <div style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600, marginTop: '0.2rem' }}>
              "{defA.definition}"
            </div>
          </div>

          <div style={{ textAlign: 'center', padding: '1.25rem', background: 'rgba(59, 130, 246, 0.08)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(59, 130, 246, 0.2)', marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Analytical Result</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff' }}>{defA.formatted_value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>{defA.unit}</div>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
            {defA.semantics}
          </p>

          <SqlViewer query={defA.sql} title="DEFINITION A SQL" />
        </div>

        {/* Delta Indicator */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '1rem' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'rgba(139, 92, 246, 0.15)',
            border: '1px solid var(--accent-purple)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-purple)'
          }}>
            <ArrowRightLeft size={24} />
          </div>
          <div style={{ textAlign: 'center', marginTop: '0.5rem' }}>
            <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 700 }}>VARIANCE</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--warning)' }}>{activePreset.difference}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--warning)', fontWeight: 600 }}>({activePreset.percentage_change})</div>
          </div>
        </div>

        {/* Definition B Card */}
        <div className="glass-panel" style={{ borderTop: '4px solid var(--accent-purple)' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-purple)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            METRIC DEFINITION B
          </span>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', margin: '0.3rem 0 0.75rem' }}>
            {defB.name}
          </h3>

          <div style={{ background: 'rgba(11, 15, 25, 0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 600 }}>Definition</div>
            <div style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 600, marginTop: '0.2rem' }}>
              "{defB.definition}"
            </div>
          </div>

          <div style={{ textAlign: 'center', padding: '1.25rem', background: 'rgba(139, 92, 246, 0.08)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(139, 92, 246, 0.2)', marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Analytical Result</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff' }}>{defB.formatted_value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)' }}>{defB.unit}</div>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
            {defB.semantics}
          </p>

          <SqlViewer query={defB.sql} title="DEFINITION B SQL" />
        </div>
      </div>

      {/* Research Takeaway Panel */}
      <div className="glass-panel" style={{
        background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(139, 92, 246, 0.05))',
        border: '1px solid var(--warning-border)',
        padding: '1.5rem 2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--warning)', marginBottom: '0.5rem' }}>
          <AlertCircle size={20} />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
            Research Takeaway & Key Insight
          </h3>
        </div>
        <p style={{ fontSize: '0.95rem', color: '#e5e7eb', lineHeight: 1.6 }}>
          {activePreset.insight}
        </p>
      </div>
    </div>
  );
}
