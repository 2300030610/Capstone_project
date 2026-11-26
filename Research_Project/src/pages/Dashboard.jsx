import React from 'react';
import { Layers, Database, CheckCircle2, AlertTriangle, ArrowRight, Play, RefreshCw, BarChart2, ShieldCheck } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Dashboard({ stats, executions, onNavigate, onSelectExecution }) {
  // Chart mock trend data
  const chartData = [
    { block: '17.5M–17.6M', reproducible: 24, mismatch: 2 },
    { block: '17.6M–17.7M', reproducible: 30, mismatch: 1 },
    { block: '17.7M–17.8M', reproducible: 28, mismatch: 3 },
    { block: '17.8M–17.9M', reproducible: 35, mismatch: 4 },
    { block: '17.9M–18.0M', reproducible: 40, mismatch: 2 },
    { block: '18.0M–18.1M', reproducible: 42, mismatch: 2 }
  ];

  const validExecutions = (executions || []).filter(e => e && typeof e.then !== 'function');

  return (
    <div className="page-wrapper">
      {/* Top Banner / Purpose Statement */}
      <div className="glass-panel" style={{
        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.1))',
        border: '1px solid rgba(59, 130, 246, 0.3)',
        marginBottom: '2rem',
        padding: '1.75rem 2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <ShieldCheck size={24} color="var(--primary)" />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            RESEARCH PLATFORM PURPOSE
          </span>
        </div>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem' }}>
          Reproducible Blockchain Analytics Engine
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '900px' }}>
          Blockchain metrics often yield conflicting values when different definitions, filters, or datasets are used.
          This system records <strong>what metrics mean</strong>, <strong>which queries and filters were applied</strong>, and <strong>the exact dataset version used</strong>—allowing researchers to re-execute queries and verify reproducibility.
        </p>
      </div>

      {/* 4 Core Stat Cards */}
      <div className="grid-4" style={{ marginBottom: '2rem' }}>
        {/* Total Metrics */}
        <div className="glass-panel glass-panel-hover" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(59, 130, 246, 0.12)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)'
          }}>
            <Layers size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Total Metrics
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.1, marginTop: '0.2rem' }}>
              {stats?.totalMetrics || 0}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', marginTop: '0.25rem' }}>
              Formal semantic definitions
            </div>
          </div>
        </div>

        {/* Queries Executed */}
        <div className="glass-panel glass-panel-hover" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(6, 182, 212, 0.12)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-cyan)'
          }}>
            <Database size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Queries Executed
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', lineHeight: 1.1, marginTop: '0.2rem' }}>
              {stats?.totalExecutions || 0}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Across Ethereum V1.2 Mainnet
            </div>
          </div>
        </div>

        {/* Reproducible Count */}
        <div className="glass-panel glass-panel-hover" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--success-bg)',
            border: '1px solid var(--success-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--success)'
          }}>
            <CheckCircle2 size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Reproducible
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--success)', lineHeight: 1.1, marginTop: '0.2rem' }}>
              {stats?.reproducibleCount || 0}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--success)', marginTop: '0.25rem' }}>
              {stats?.reproducibilityRate || 100}% Reproducibility Rate
            </div>
          </div>
        </div>

        {/* Mismatches */}
        <div className="glass-panel glass-panel-hover" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--warning-bg)',
            border: '1px solid var(--warning-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--warning)'
          }}>
            <AlertTriangle size={26} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Mismatches
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--warning)', lineHeight: 1.1, marginTop: '0.2rem' }}>
              {stats?.mismatchCount || 0}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--warning)', marginTop: '0.25rem' }}>
              Filter & Version Variances
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Chart + Recent Executions Table */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        {/* Trend Area Chart */}
        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                Reproducibility Verification Trends
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Execution outcomes aggregated over block ranges (17.5M to 18.1M)
              </p>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', background: 'rgba(6,182,212,0.1)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-sm)' }}>
              Live Node Monitor
            </span>
          </div>

          <div style={{ height: '240px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorMis" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="block" stroke="#6b7280" fontSize={11} />
                <YAxis stroke="#6b7280" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#121826', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px', color: '#fff' }}
                />
                <Area type="monotone" dataKey="reproducible" stroke="#10b981" fillOpacity={1} fill="url(#colorRep)" name="Reproducible" />
                <Area type="monotone" dataKey="mismatch" stroke="#f59e0b" fillOpacity={1} fill="url(#colorMis)" name="Mismatch" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Launch Query Box */}
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>
              <Play size={20} />
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                Run Analytics
              </h3>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
              Construct new analytical queries with explicit dataset versions, block ranges, and transaction status filters.
            </p>
            <div style={{ background: 'rgba(11, 15, 25, 0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--bg-card-border)', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-dim)', fontWeight: 700 }}>Default Dataset</div>
              <div style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 600, marginTop: '0.2rem' }}>Ethereum Mainnet V1.2</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-purple)' }}>Blocks 18,000,000 → 18,100,000</div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('builder')}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            Launch Query Builder <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Recent Executions Section */}
      <div className="glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
              Recent Query Executions
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Latest analytical query executions and reproducibility status records
            </p>
          </div>
          <button
            onClick={() => onNavigate('history')}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
          >
            View All History <ArrowRight size={14} />
          </button>
        </div>

        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Execution ID</th>
                <th>Metric</th>
                <th>Block Range</th>
                <th>Result</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {validExecutions.slice(0, 5).map((exec) => (
                <tr key={exec.execution_id}>
                  <td className="font-mono" style={{ color: 'var(--primary)', fontWeight: 600 }}>
                    {exec.execution_id}
                  </td>
                  <td style={{ fontWeight: 600, color: '#fff' }}>
                    {exec.metric_name}
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>
                    {(Number(exec.context?.start_block || 0) / 1000000).toFixed(1)}M – {(Number(exec.context?.end_block || 0) / 1000000).toFixed(1)}M
                  </td>
                  <td className="font-mono" style={{ fontWeight: 700, color: '#fff' }}>
                    {exec.result?.formatted_value}
                  </td>
                  <td>
                    <StatusBadge status={exec.reproducibility} />
                  </td>
                  <td>
                    <button
                      onClick={() => onSelectExecution(exec, 'results')}
                      className="btn btn-secondary"
                      style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
