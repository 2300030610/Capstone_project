import React, { useState } from 'react';
import { History as HistoryIcon, Search, Eye, RefreshCw, Filter } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

export default function History({ executions, onSelectExecution, onNavigateToReproducibility }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredExecutions = executions.filter((e) => {
    if (!e || typeof e.then === 'function') return false;

    const matchesSearch =
      (e.execution_id && e.execution_id.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (e.metric_name && e.metric_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (e.result?.formatted_value && e.result.formatted_value.includes(searchTerm));

    const matchesStatus =
      statusFilter === 'All' || e.reproducibility === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <HistoryIcon color="var(--primary)" /> Analytical Execution History Log
          </h1>
          <p className="page-subtitle">
            Immutable audit log of all recorded analytical query runs, dataset contexts, and reproducibility outcomes
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
          <input
            type="text"
            placeholder="Search by Execution ID (e.g. EXEC-000145), Metric, or Result..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Filter size={15} color="var(--text-dim)" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
            style={{ width: 'auto', fontSize: '0.85rem' }}
          >
            <option value="All">All Statuses</option>
            <option value="Reproducible">Reproducible Only</option>
            <option value="Mismatch">Mismatches Only</option>
          </select>
        </div>
      </div>

      {/* Audit Table */}
      <div className="glass-panel">
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Execution ID</th>
                <th>Metric Name</th>
                <th>Dataset & Version</th>
                <th>Block Range</th>
                <th>Result Record</th>
                <th>Reproducibility Status</th>
                <th>Execution Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredExecutions.length > 0 ? (
                filteredExecutions.map((exec) => (
                  <tr key={exec.execution_id}>
                    <td className="font-mono" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                      {exec.execution_id}
                    </td>
                    <td style={{ fontWeight: 600, color: '#fff' }}>
                      {exec.metric_name}
                    </td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {exec.context?.dataset_name} <br />
                      <span style={{ color: 'var(--accent-purple)', fontSize: '0.78rem' }}>{exec.context?.dataset_version}</span>
                    </td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      {Number(exec.context?.start_block || 0).toLocaleString()} → {Number(exec.context?.end_block || 0).toLocaleString()}
                    </td>
                    <td className="font-mono" style={{ fontWeight: 700, color: '#fff' }}>
                      {exec.result?.formatted_value} <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>{exec.result?.unit}</span>
                    </td>
                    <td>
                      <StatusBadge status={exec.reproducibility} />
                    </td>
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                      {exec.execution_time ? new Date(exec.execution_time).toLocaleString() : ''}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          onClick={() => onSelectExecution(exec, 'results')}
                          className="btn btn-secondary"
                          style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem' }}
                          title="Inspect Execution Context"
                        >
                          <Eye size={13} /> Context
                        </button>
                        <button
                          onClick={() => onNavigateToReproducibility(exec)}
                          className="btn btn-outline-success"
                          style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem' }}
                          title="Re-run Reproducibility Check"
                        >
                          <RefreshCw size={13} /> Re-run
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                    No execution records match the active filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
