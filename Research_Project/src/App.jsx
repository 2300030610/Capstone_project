import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

import Dashboard from './pages/Dashboard';
import Metrics from './pages/Metrics';
import QueryBuilder from './pages/QueryBuilder';
import Results from './pages/Results';
import Reproducibility from './pages/Reproducibility';
import Comparison from './pages/Comparison';
import History from './pages/History';

import { apiService } from './services/api';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [metrics, setMetrics] = useState([]);
  const [executions, setExecutions] = useState([]);
  const [datasets, setDatasets] = useState([]);
  const [presets, setPresets] = useState([]);
  const [stats, setStats] = useState({
    totalMetrics: 0,
    totalExecutions: 0,
    reproducibleCount: 0,
    mismatchCount: 0,
    reproducibilityRate: 100
  });
  const [currentExecution, setCurrentExecution] = useState(null);
  const [selectedMetricForQuery, setSelectedMetricForQuery] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const refreshAllData = async () => {
    try {
      const [m, e, d, p, s] = await Promise.all([
        apiService.getMetrics(),
        apiService.getExecutions(),
        apiService.getDatasets(),
        apiService.getComparisonPresets(),
        apiService.getDashboardStats()
      ]);

      setMetrics(m || []);
      setExecutions(e || []);
      setDatasets(d || []);
      setPresets(p || []);
      setStats(s || { totalMetrics: 0, totalExecutions: 0, reproducibleCount: 0, mismatchCount: 0, reproducibilityRate: 100 });

      if (e && e.length > 0) {
        setCurrentExecution(prev => prev ? (e.find(item => item.execution_id === prev.execution_id) || e[0]) : e[0]);
      }
    } catch (err) {
      console.error('Failed to load initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  // Navigation handlers
  const navigateToPage = (pageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectExecution = (exec, pageToNavigate = 'results') => {
    setCurrentExecution(exec);
    navigateToPage(pageToNavigate);
  };

  const handleBuildQueryFromMetric = (metric) => {
    setSelectedMetricForQuery(metric);
    navigateToPage('builder');
  };

  const handleAddMetric = async (newMetric) => {
    const created = await apiService.addMetric(newMetric);
    await refreshAllData();
    return created;
  };

  const handleExecuteQuery = async (queryParams) => {
    const newExec = await apiService.executeQuery(queryParams);
    await refreshAllData();
    if (newExec) setCurrentExecution(newExec);
    return newExec;
  };

  const handleReRunExecution = async (originalExecId, overrideParams) => {
    const result = await apiService.reRunExecution(originalExecId, overrideParams);
    await refreshAllData();
    return result;
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', background: '#0a0d14', color: '#38bdf8', fontFamily: 'sans-serif' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>ChainVerify</div>
          <div style={{ fontSize: '14px', color: '#94a3b8' }}>Connecting to MySQL Database & Backend API...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar currentPage={currentPage} setCurrentPage={navigateToPage} />

      {/* Main Content Area */}
      <main className="main-content">
        <Header searchFilter={searchFilter} setSearchFilter={setSearchFilter} />

        {currentPage === 'dashboard' && (
          <Dashboard
            stats={stats}
            executions={executions}
            onNavigate={navigateToPage}
            onSelectExecution={handleSelectExecution}
          />
        )}

        {currentPage === 'metrics' && (
          <Metrics
            metrics={metrics}
            onAddMetric={handleAddMetric}
            onBuildQuery={handleBuildQueryFromMetric}
          />
        )}

        {currentPage === 'builder' && (
          <QueryBuilder
            metrics={metrics}
            datasets={datasets}
            initialMetric={selectedMetricForQuery}
            onExecuteQuery={handleExecuteQuery}
            onNavigateToResults={(exec) => handleSelectExecution(exec, 'results')}
          />
        )}

        {currentPage === 'results' && (
          <Results
            currentExecution={currentExecution}
            executions={executions}
            onSelectExecution={(exec) => setCurrentExecution(exec)}
            onNavigateToReproducibility={(exec) => handleSelectExecution(exec, 'reproducibility')}
            onBack={() => navigateToPage('dashboard')}
          />
        )}

        {currentPage === 'reproducibility' && (
          <Reproducibility
            targetExecution={currentExecution}
            executions={executions}
            datasets={datasets}
            onReRunExecution={handleReRunExecution}
          />
        )}

        {currentPage === 'comparison' && (
          <Comparison presets={presets} />
        )}

        {currentPage === 'history' && (
          <History
            executions={executions}
            onSelectExecution={handleSelectExecution}
            onNavigateToReproducibility={(exec) => handleSelectExecution(exec, 'reproducibility')}
          />
        )}
      </main>
    </div>
  );
}
