import React, { useState, useEffect } from 'react';
import { Terminal, Play, Database, Layers, CheckCircle2, ArrowRight, RefreshCw } from 'lucide-react';
import SqlViewer from '../components/SqlViewer';

export default function QueryBuilder({ metrics, datasets, initialMetric, onExecuteQuery, onNavigateToResults }) {
  const [selectedMetricId, setSelectedMetricId] = useState(initialMetric?.metric_id || metrics[0]?.metric_id || 'MTR-001');
  const [datasetId, setDatasetId] = useState(datasets[0]?.id || 'eth-mainnet');
  const [datasetVersion, setDatasetVersion] = useState('V1.2 Archive');
  const [startBlock, setStartBlock] = useState('18000000');
  const [endBlock, setEndBlock] = useState('18100000');
  const [statusFilter, setStatusFilter] = useState('Successful');
  const [addressFilter, setAddressFilter] = useState('Sender');

  const [isExecuting, setIsExecuting] = useState(false);
  const [lastExecution, setLastExecution] = useState(null);

  const selectedMetric = metrics.find(m => m.metric_id === selectedMetricId) || metrics[0];
  const selectedDataset = datasets.find(d => d.id === datasetId) || datasets[0];

  // Keep dataset version synced with selected dataset
  useEffect(() => {
    if (selectedDataset) {
      setDatasetVersion(selectedDataset.version);
    }
  }, [datasetId]);

  // Construct dynamic SQL preview string
  const start = parseInt(startBlock, 10) || 18000000;
  const end = parseInt(endBlock, 10) || 18100000;
  let whereClause = `WHERE block_number BETWEEN ${start} AND ${end}`;
  if (statusFilter === 'Successful') whereClause += `\nAND status = 1`;
  if (statusFilter === 'Failed') whereClause += `\nAND status = 0`;
  if (addressFilter === 'Sender') whereClause += `\nAND from_address IS NOT NULL`;

  const liveSql = selectedMetric?.sql_template
    ? selectedMetric.sql_template.replace('{start_block}', start).replace('{end_block}', end)
    : `SELECT COUNT(*)\nFROM transactions\n${whereClause};`;

  const handleRunQuery = async (e) => {
    e.preventDefault();
    setIsExecuting(true);
    setLastExecution(null);

    try {
      const result = await onExecuteQuery({
        metricId: selectedMetricId,
        datasetId,
        datasetVersion,
        startBlock: start,
        endBlock: end,
        statusFilter,
        addressFilter
      });
      setLastExecution(result);
    } catch (err) {
      console.error('Error executing query:', err);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <Terminal color="var(--primary)" /> Analytical Query Builder
          </h1>
          <p className="page-subtitle">
            Configure exact dataset versions, block intervals, and filter conditions to execute reproducible queries
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Form Column */}
        <div className="glass-panel">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Layers size={18} color="var(--accent-cyan)" /> Query Configuration
          </h3>

          <form onSubmit={handleRunQuery}>
            {/* Metric Select */}
            <div className="form-group">
              <label className="form-label">Select Metric</label>
              <select
                value={selectedMetricId}
                onChange={(e) => setSelectedMetricId(e.target.value)}
                className="form-select"
              >
                {metrics.map((m) => (
                  <option key={m.metric_id} value={m.metric_id}>
                    {m.metric_name} ({m.unit}) — v{m.version}
                  </option>
                ))}
              </select>
              {selectedMetric && (
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.35rem', background: 'rgba(255,255,255,0.02)', padding: '0.5rem', borderRadius: '4px' }}>
                  Semantic Intent: <span style={{ color: '#fff' }}>"{selectedMetric.definition}"</span>
                </div>
              )}
            </div>

            {/* Dataset Select */}
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Dataset</label>
                <select
                  value={datasetId}
                  onChange={(e) => setDatasetId(e.target.value)}
                  className="form-select"
                >
                  {datasets.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Dataset Version</label>
                <input
                  type="text"
                  value={datasetVersion}
                  onChange={(e) => setDatasetVersion(e.target.value)}
                  className="form-input"
                  placeholder="e.g. V1.2 Archive"
                />
              </div>
            </div>

            {/* Block Range */}
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Start Block</label>
                <input
                  type="number"
                  value={startBlock}
                  onChange={(e) => setStartBlock(e.target.value)}
                  className="form-input font-mono"
                />
              </div>

              <div className="form-group">
                <label className="form-label">End Block</label>
                <input
                  type="number"
                  value={endBlock}
                  onChange={(e) => setEndBlock(e.target.value)}
                  className="form-input font-mono"
                />
              </div>
            </div>

            {/* Transaction Status Filter */}
            <div className="form-group">
              <label className="form-label">Transaction Status Filter</label>
              <div className="radio-group">
                {['All', 'Successful', 'Failed'].map((opt) => (
                  <div
                    key={opt}
                    onClick={() => setStatusFilter(opt)}
                    className={`radio-card ${statusFilter === opt ? 'active' : ''}`}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: statusFilter === opt ? 'var(--primary)' : 'var(--text-dim)' }}></span>
                    {opt}
                  </div>
                ))}
              </div>
            </div>

            {/* Address Type Filter */}
            <div className="form-group">
              <label className="form-label">Address Type Filter</label>
              <div className="radio-group">
                {['All', 'Sender', 'Receiver'].map((opt) => (
                  <div
                    key={opt}
                    onClick={() => setAddressFilter(opt)}
                    className={`radio-card ${addressFilter === opt ? 'active' : ''}`}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: addressFilter === opt ? 'var(--primary)' : 'var(--text-dim)' }}></span>
                    {opt}
                  </div>
                ))}
              </div>
            </div>

            {/* Run Query Action Button */}
            <button
              type="submit"
              disabled={isExecuting}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.9rem', fontSize: '1rem', marginTop: '1.5rem' }}
            >
              {isExecuting ? (
                <>
                  <RefreshCw size={18} className="spin" /> Calculating Metric...
                </>
              ) : (
                <>
                  <Play size={18} /> RUN QUERY
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live SQL Preview & Execution Result Output Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-panel">
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
              Generated Analytical SQL Preview
            </h3>
            <SqlViewer query={liveSql} title="PREVIEW STATEMENT" />
          </div>

          {/* Execution Result Box */}
          {lastExecution && lastExecution.result && (
            <div className="glass-panel" style={{
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.12), rgba(59, 130, 246, 0.08))',
              border: '1px solid var(--success-border)',
              animation: 'fadeIn 0.3s ease-out'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--success)' }}>
                  <CheckCircle2 size={20} />
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    Query Execution Completed
                  </span>
                </div>
                <span className="font-mono" style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>
                  ID: {lastExecution.execution_id}
                </span>
              </div>

              <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                  Resulting Metric Value
                </div>
                <div style={{ fontSize: '2.75rem', fontWeight: 800, color: '#fff', margin: '0.2rem 0' }}>
                  {lastExecution.result.formatted_value}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)' }}>
                  {lastExecution.result.unit}
                </div>
              </div>

              {lastExecution.context && (
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '0.75rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Dataset: {lastExecution.context.dataset_name} ({lastExecution.context.dataset_version})</span>
                  <span>Blocks: {Number(lastExecution.context.start_block).toLocaleString()} → {Number(lastExecution.context.end_block).toLocaleString()}</span>
                </div>
              )}

              <button
                onClick={() => onNavigateToResults(lastExecution)}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '1.25rem' }}
              >
                View Full Execution Record & SQL <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
