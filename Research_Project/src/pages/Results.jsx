import React from 'react';
import { Database, ArrowLeft, RefreshCw, FileText } from 'lucide-react';
import ResultCard from '../components/ResultCard';

export default function Results({ currentExecution, executions, onSelectExecution, onNavigateToReproducibility, onBack }) {
  const activeExecution = currentExecution || executions[0];

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Database color="var(--primary)" /> Query Results & Context
          </h1>
          <p className="page-subtitle">
            Authoritative result record signed with dataset environment metadata and exact SQL
          </p>
        </div>

        {onBack && (
          <button onClick={onBack} className="btn btn-secondary">
            <ArrowLeft size={16} /> Back
          </button>
        )}
      </div>

      {/* Execution Selector if browsing multiple */}
      {executions.length > 1 && (
        <div className="glass-panel" style={{ padding: '0.9rem 1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            Select Execution Record:
          </span>
          <select
            value={activeExecution?.execution_id}
            onChange={(e) => {
              const found = executions.find(ex => ex.execution_id === e.target.value);
              if (found) onSelectExecution(found, 'results');
            }}
            className="form-select"
            style={{ width: 'auto', flex: 1, height: '38px', fontSize: '0.85rem' }}
          >
            {executions.map((e) => (
              <option key={e.execution_id} value={e.execution_id}>
                {e.execution_id} — {e.metric_name} ({e.result.formatted_value} {e.result.unit}) [{e.reproducibility}]
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Main Result Card */}
      {activeExecution ? (
        <ResultCard
          execution={activeExecution}
          onReRun={() => onNavigateToReproducibility(activeExecution)}
        />
      ) : (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>No execution selected. Run a query first!</p>
        </div>
      )}
    </div>
  );
}
