import React, { useState, useEffect } from 'react';
import { CheckCircle2, RefreshCw, AlertTriangle, Database, Sliders, Play } from 'lucide-react';
import ReproducibilityCard from '../components/ReproducibilityCard';

export default function Reproducibility({ targetExecution, executions, datasets, onReRunExecution }) {
  const [selectedExecId, setSelectedExecId] = useState(targetExecution?.execution_id || executions[0]?.execution_id || 'EXEC-000145');
  
  // Parameter override controls to simulate parameter drift testing
  const [datasetVersion, setDatasetVersion] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [addressFilter, setAddressFilter] = useState('');
  const [startBlock, setStartBlock] = useState('');
  const [endBlock, setEndBlock] = useState('');

  const [isReRunning, setIsReRunning] = useState(false);
  const [reRunResult, setReRunResult] = useState(null);

  const selectedOriginal = executions.find(e => e.execution_id === selectedExecId) || executions[0];

  // Sync controls whenever selected execution changes
  useEffect(() => {
    if (selectedOriginal && selectedOriginal.context && selectedOriginal.filters) {
      setDatasetVersion(selectedOriginal.context.dataset_version || '');
      setStatusFilter(selectedOriginal.filters.status || 'All');
      setAddressFilter(selectedOriginal.filters.address_type || 'All');
      setStartBlock((selectedOriginal.context.start_block || 18000000).toString());
      setEndBlock((selectedOriginal.context.end_block || 18100000).toString());
      setReRunResult(null);
    }
  }, [selectedExecId, selectedOriginal]);

  const handleRunVerification = async (e) => {
    e?.preventDefault();
    setIsReRunning(true);

    try {
      const res = await onReRunExecution(selectedExecId, {
        datasetVersion,
        statusFilter,
        addressFilter,
        startBlock: parseInt(startBlock, 10),
        endBlock: parseInt(endBlock, 10)
      });
      setReRunResult(res);
    } catch (err) {
      console.error('Error running reproducibility verification:', err);
    } finally {
      setIsReRunning(false);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <CheckCircle2 color="var(--primary)" /> Reproducibility Verification Engine
          </h1>
          <p className="page-subtitle">
            Re-execute historical queries under identical or modified data contexts to verify result consistency
          </p>
        </div>
      </div>

      {/* Execution Selector & Override Control Panel */}
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sliders size={18} color="var(--accent-cyan)" /> Re-Execution Parameter Controls
        </h3>

        <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
          <div className="form-group">
            <label className="form-label">Select Original Execution to Re-Run</label>
            <select
              value={selectedExecId}
              onChange={(e) => setSelectedExecId(e.target.value)}
              className="form-select"
            >
              {executions.map((ex) => (
                <option key={ex.execution_id} value={ex.execution_id}>
                  {ex.execution_id} — {ex.metric_name} ({ex.result?.formatted_value} {ex.result?.unit}) [{ex.reproducibility}]
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Target Dataset Version (Override to Test Mismatch)</label>
            <select
              value={datasetVersion}
              onChange={(e) => setDatasetVersion(e.target.value)}
              className="form-select"
            >
              <option value="V1.2 Archive">V1.2 Archive (Identical Original)</option>
              <option value="V1.0 Pruned">V1.0 Pruned (Simulate Pruned Node State - Mismatch)</option>
              <option value="V2.1 Beta">V2.1 Beta (Simulate Schema Shift)</option>
            </select>
          </div>
        </div>

        <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
          <div className="form-group">
            <label className="form-label">Status Filter</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-select"
            >
              <option value="Successful">Successful</option>
              <option value="All">All Transactions</option>
              <option value="Failed">Failed Only</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Address Type Filter</label>
            <select
              value={addressFilter}
              onChange={(e) => setAddressFilter(e.target.value)}
              className="form-select"
            >
              <option value="Sender">Sender</option>
              <option value="All">All Addresses</option>
              <option value="Receiver">Receiver</option>
            </select>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button
              onClick={handleRunVerification}
              disabled={isReRunning}
              className="btn btn-primary"
              style={{ width: '100%', height: '42px' }}
            >
              {isReRunning ? (
                <>
                  <RefreshCw size={16} className="spin" /> Verifying...
                </>
              ) : (
                <>
                  <RefreshCw size={16} /> RE-RUN & VERIFY
                </>
              )}
            </button>
          </div>
        </div>

        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: 'rgba(255, 255, 255, 0.02)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)' }}>
          💡 <strong>Tip for examiners:</strong> Click <em>"RE-RUN & VERIFY"</em> with identical parameters to demonstrate <strong style={{ color: 'var(--success)' }}>✓ RESULT REPRODUCIBLE</strong>. Change <em>Dataset Version</em> or <em>Status Filter</em> to trigger <strong style={{ color: 'var(--warning)' }}>⚠ RESULT MISMATCH</strong> and inspect the diagnostic breakdown.
        </div>
      </div>

      {/* Side by Side Comparison Display */}
      {reRunResult ? (
        <ReproducibilityCard
          original={reRunResult.original}
          reExecution={reRunResult.reExecution}
        />
      ) : selectedOriginal ? (
        <ReproducibilityCard
          original={selectedOriginal}
          reExecution={selectedOriginal}
        />
      ) : null}
    </div>
  );
}
