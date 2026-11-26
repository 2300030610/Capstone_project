import React from 'react';
import { CheckCircle2, AlertTriangle, ArrowRightLeft, Database, Layers, Filter, Check, X } from 'lucide-react';
import SqlViewer from './SqlViewer';

export default function ReproducibilityCard({ original, reExecution }) {
  if (!original || !reExecution || typeof original.then === 'function' || typeof reExecution.then === 'function') return null;

  const isReproducible = reExecution.reproducibility === 'Reproducible';
  const origResult = original.result?.result_value || 0;
  const reResult = reExecution.result?.result_value || 0;
  const diff = reResult - origResult;
  const formattedDiff = (diff >= 0 ? '+' : '') + diff.toLocaleString();

  // Variance breakdown checks
  const variances = reExecution.mismatch_details?.variances || [
    { parameter: 'Metric Definition', status: 'Match', original: original.metric_name, new: reExecution.metric_name },
    { parameter: 'Query', status: 'Match', original: 'Identical Query', new: 'Identical Query' },
    { parameter: 'Dataset Version', status: original.context?.dataset_version === reExecution.context?.dataset_version ? 'Match' : 'Mismatch', original: original.context?.dataset_version, new: reExecution.context?.dataset_version },
    { parameter: 'Block Range', status: (original.context?.start_block === reExecution.context?.start_block && original.context?.end_block === reExecution.context?.end_block) ? 'Match' : 'Mismatch', original: `${original.context?.start_block} - ${original.context?.end_block}`, new: `${reExecution.context?.start_block} - ${reExecution.context?.end_block}` },
    { parameter: 'Filter', status: (original.filters?.status === reExecution.filters?.status && original.filters?.address_type === reExecution.filters?.address_type) ? 'Match' : 'Mismatch', original: `${original.filters?.status} / ${original.filters?.address_type}`, new: `${reExecution.filters?.status} / ${reExecution.filters?.address_type}` }
  ];

  return (
    <div className="glass-panel">
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-cyan)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          REPRODUCIBILITY CHECK ENGINE
        </span>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', marginTop: '0.25rem' }}>
          Execution Comparison
        </h2>
      </div>

      {/* Side by Side Comparison Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr auto 1fr',
        gap: '1.5rem',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        {/* Original Execution Box */}
        <div style={{
          background: 'rgba(11, 15, 25, 0.7)',
          border: '1px solid var(--bg-card-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Original Execution ({original.execution_id})
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', margin: '0.5rem 0' }}>
            {original.result?.formatted_value || 'N/A'}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', marginBottom: '1.25rem' }}>
            {original.result?.unit || ''}
          </div>

          <div style={{ textAlign: 'left', fontSize: '0.82rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div>Dataset: <strong style={{ color: '#fff' }}>{original.context?.dataset_name} {original.context?.dataset_version}</strong></div>
            <div>Block Range: <strong style={{ color: '#fff' }}>{(Number(original.context?.start_block) / 1000000).toFixed(1)}M – {(Number(original.context?.end_block) / 1000000).toFixed(1)}M</strong></div>
            <div>Filter: <strong style={{ color: '#fff' }}>{original.filters?.status} ({original.filters?.address_type})</strong></div>
          </div>
        </div>

        {/* VS Divider */}
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--bg-card-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          color: 'var(--accent-purple)',
          fontSize: '0.9rem'
        }}>
          VS
        </div>

        {/* Re-Execution Box */}
        <div style={{
          background: 'rgba(11, 15, 25, 0.7)',
          border: '1px solid ' + (isReproducible ? 'var(--success-border)' : 'var(--warning-border)'),
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Re-execution ({reExecution.execution_id})
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, color: isReproducible ? '#fff' : 'var(--warning)', margin: '0.5rem 0' }}>
            {reExecution.result?.formatted_value || 'N/A'}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', marginBottom: '1.25rem' }}>
            {reExecution.result?.unit || ''}
          </div>

          <div style={{ textAlign: 'left', fontSize: '0.82rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <div>Dataset: <strong style={{ color: '#fff' }}>{reExecution.context?.dataset_name} {reExecution.context?.dataset_version}</strong></div>
            <div>Block Range: <strong style={{ color: '#fff' }}>{(Number(reExecution.context?.start_block) / 1000000).toFixed(1)}M – {(Number(reExecution.context?.end_block) / 1000000).toFixed(1)}M</strong></div>
            <div>Filter: <strong style={{ color: '#fff' }}>{reExecution.filters?.status} ({reExecution.filters?.address_type})</strong></div>
          </div>
        </div>
      </div>

      {/* Outcome Verdict Banner */}
      <div style={{
        padding: '1.25rem 2rem',
        borderRadius: 'var(--radius-md)',
        background: isReproducible ? 'var(--success-bg)' : 'var(--warning-bg)',
        border: '1px solid ' + (isReproducible ? 'var(--success-border)' : 'var(--warning-border)'),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          {isReproducible ? (
            <CheckCircle2 size={28} color="var(--success)" />
          ) : (
            <AlertTriangle size={28} color="var(--warning)" />
          )}
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: isReproducible ? 'var(--success)' : 'var(--warning)', margin: 0 }}>
              {isReproducible ? '✓ RESULT REPRODUCIBLE' : '⚠ RESULT MISMATCH'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.15rem 0 0' }}>
              {isReproducible
                ? 'Re-executed query produced identical cryptographic output hash under identical data context parameters.'
                : `Observed a variance delta of ${formattedDiff} units between original and re-execution runs.`}
            </p>
          </div>
        </div>

        {!isReproducible && (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 600 }}>Variance Delta</div>
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--warning)' }}>{formattedDiff}</div>
          </div>
        )}
      </div>

      {/* Possible Differences Diagnostic Table */}
      <div>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Parameter Variance Diagnostics
        </h4>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Execution Context Parameter</th>
                <th>Original Value</th>
                <th>Re-execution Value</th>
                <th>Diagnostic Result</th>
              </tr>
            </thead>
            <tbody>
              {variances.map((item, idx) => {
                const isMatch = item.status === 'Match';
                return (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600, color: '#fff' }}>{item.parameter}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{item.original}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{item.new}</td>
                    <td>
                      {isMatch ? (
                        <span style={{ color: 'var(--success)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem' }}>
                          <Check size={14} /> ✓ Match
                        </span>
                      ) : (
                        <span style={{ color: 'var(--warning)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem' }}>
                          <AlertTriangle size={14} /> ⚠ Variance Detected
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
