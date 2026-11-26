import React from 'react';
import { Database, Layers, Filter, RefreshCw, Hash, Calendar, CheckCircle2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import SqlViewer from './SqlViewer';

export default function ResultCard({ execution, onReRun }) {
  if (!execution || typeof execution.then === 'function') return null;

  const {
    execution_id,
    metric_name,
    context,
    filters,
    result,
    query,
    reproducibility
  } = execution;

  return (
    <div className="glass-panel" style={{ padding: '2rem' }}>
      {/* Header Info */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            ANALYTICAL EXECUTION RECORD
          </span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginTop: '0.2rem' }}>
            {metric_name}
          </h2>
        </div>
        <StatusBadge status={reproducibility} />
      </div>

      {/* Main Result Display Hero */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.12), rgba(139, 92, 246, 0.08))',
        border: '1px solid rgba(59, 130, 246, 0.25)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        textAlign: 'center',
        marginBottom: '2rem',
        boxShadow: 'inset 0 0 20px rgba(59, 130, 246, 0.05)'
      }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Calculated Metric Result
        </div>
        <div style={{
          fontSize: '3.5rem',
          fontWeight: 800,
          color: '#ffffff',
          letterSpacing: '-0.03em',
          margin: '0.5rem 0',
          textShadow: '0 0 30px rgba(59, 130, 246, 0.3)'
        }}>
          {result?.formatted_value || 'N/A'}
        </div>
        <div style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
          {result?.unit || ''}
        </div>
      </div>

      {/* Data Context & Execution Parameters */}
      <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
        <div style={{ background: 'rgba(11, 15, 25, 0.6)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--bg-card-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
            <Database size={14} color="var(--accent-cyan)" />
            <span>Dataset Context</span>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '0.25rem' }}>
            Dataset: <strong>{context?.dataset_name || 'Ethereum Mainnet'}</strong>
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Version: <strong style={{ color: 'var(--accent-purple)' }}>{context?.dataset_version || 'V1.2 Archive'}</strong>
          </div>
        </div>

        <div style={{ background: 'rgba(11, 15, 25, 0.6)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--bg-card-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
            <Layers size={14} color="var(--primary)" />
            <span>Block Range & Filters</span>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#fff', marginBottom: '0.25rem' }}>
            Block Range: <strong>{Number(context?.start_block || 18000000).toLocaleString()} → {Number(context?.end_block || 18100000).toLocaleString()}</strong>
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Filter: <strong>{filters?.status || 'All'} Transactions ({filters?.address_type || 'All'} Address)</strong>
          </div>
        </div>
      </div>

      {/* Execution ID & Hash Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem',
        padding: '0.9rem 1.25rem',
        background: 'rgba(255, 255, 255, 0.02)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--bg-card-border)',
        marginBottom: '1.5rem',
        fontSize: '0.85rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Execution ID:</span>
          <strong className="font-mono" style={{ color: 'var(--primary)' }}>{execution_id}</strong>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Hash size={14} color="var(--text-dim)" />
          <span style={{ color: 'var(--text-muted)' }}>Hash:</span>
          <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {result?.result_hash || 'N/A'}
          </span>
        </div>

        {onReRun && (
          <button
            onClick={() => onReRun(execution)}
            className="btn btn-outline-success"
            style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
          >
            <RefreshCw size={14} /> Re-run Query
          </button>
        )}
      </div>

      {/* SQL Query Used */}
      {query && <SqlViewer query={query} title="EXACT QUERY EXECUTED" />}
    </div>
  );
}
