import { INITIAL_METRICS, INITIAL_EXECUTIONS, DATASETS, COMPARISON_PRESETS } from './mockData';

const API_BASE_URL = 'http://localhost:5000/api';

// Fallback Local Storage Helpers
const getStored = (key, defaultData) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultData;
  } catch (e) {
    return defaultData;
  }
};

const setStored = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Storage error:', e);
  }
};

let metrics = getStored('cb_metrics', INITIAL_METRICS);
let executions = getStored('cb_executions', INITIAL_EXECUTIONS);

export const apiService = {
  // Check Backend MySQL Health
  checkHealth: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend API offline, using client fallback:', e);
    }
    return { status: 'offline' };
  },

  // Metric Management
  getMetrics: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/metrics`);
      if (res.ok) {
        const data = await res.json();
        metrics = data;
        setStored('cb_metrics', metrics);
        return data;
      }
    } catch (e) {
      console.warn('Using local metrics fallback');
    }
    return metrics;
  },

  getMetricById: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/metrics/${id}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Using local metric lookup fallback');
    }
    return metrics.find(m => m.metric_id === id);
  },

  addMetric: async (newMetric) => {
    try {
      const res = await fetch(`${API_BASE_URL}/metrics`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMetric)
      });
      if (res.ok) {
        const created = await res.json();
        metrics = [created, ...metrics];
        setStored('cb_metrics', metrics);
        return created;
      }
    } catch (e) {
      console.warn('Using local addMetric fallback');
    }

    const created = {
      ...newMetric,
      metric_id: `MTR-${String(metrics.length + 1).padStart(3, '0')}`,
      version: newMetric.version || '1.0',
      sql_template: newMetric.sql_template || `SELECT COUNT(*)\nFROM transactions\nWHERE block_number BETWEEN {start_block} AND {end_block};`,
      created_at: new Date().toISOString()
    };
    metrics = [created, ...metrics];
    setStored('cb_metrics', metrics);
    return created;
  },

  // Datasets
  getDatasets: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/datasets`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Using local datasets fallback');
    }
    return DATASETS;
  },

  // Executions Management
  getExecutions: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/executions`);
      if (res.ok) {
        const data = await res.json();
        executions = data;
        setStored('cb_executions', executions);
        return data;
      }
    } catch (e) {
      console.warn('Using local executions fallback');
    }
    return executions;
  },

  getExecutionById: async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/executions/${id}`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Using local execution lookup fallback');
    }
    return executions.find(e => e.execution_id === id);
  },

  // Dynamic Query Execution Calculation Engine (MySQL Backed)
  executeQuery: async ({ metricId, datasetId, datasetVersion, startBlock, endBlock, statusFilter, addressFilter }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/executions/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ metricId, datasetId, datasetVersion, startBlock, endBlock, statusFilter, addressFilter })
      });
      if (res.ok) {
        const newExecution = await res.json();
        executions = [newExecution, ...executions];
        setStored('cb_executions', executions);
        return newExecution;
      }
    } catch (e) {
      console.warn('Using local executeQuery fallback:', e);
    }

    // Local Fallback Calculation
    const metric = metrics.find(m => m.metric_id === metricId) || metrics[0];
    const dataset = DATASETS.find(d => d.id === datasetId) || DATASETS[0];

    const start = parseInt(startBlock, 10) || 18000000;
    const end = parseInt(endBlock, 10) || 18100000;
    const blockDelta = Math.max(100, end - start);

    let baseMultiplier = 5.2431;
    if (metric.metric_name.includes('Count') && !metric.metric_name.includes('Transfer')) baseMultiplier = 42.531;
    if (metric.metric_name.includes('Volume')) baseMultiplier = 12.840;
    if (metric.metric_name.includes('Gas')) baseMultiplier = 234.15;
    if (metric.metric_name.includes('Token')) baseMultiplier = 8.129;

    let filterFactor = 1.0;
    if (statusFilter === 'Successful') filterFactor = 0.968;
    if (statusFilter === 'Failed') filterFactor = 0.032;
    if (addressFilter === 'Sender') filterFactor *= 0.73;
    if (addressFilter === 'Receiver') filterFactor *= 0.61;

    let datasetFactor = 1.0;
    if (datasetVersion.includes('Pruned')) datasetFactor = 0.892;

    const rawValue = Math.round((blockDelta / 1000) * baseMultiplier * filterFactor * datasetFactor * 100);
    
    const seed = `${metric.metric_id}-${dataset.id}-${datasetVersion}-${start}-${end}-${statusFilter}-${addressFilter}-${rawValue}`;
    let hashNum = 0;
    for (let i = 0; i < seed.length; i++) {
      hashNum = ((hashNum << 5) - hashNum) + seed.charCodeAt(i);
      hashNum |= 0;
    }
    const hexHash = '0x' + Math.abs(hashNum).toString(16).padStart(8, '0') + 'c7e9d4023b123456789abcdef0123456'.slice(0, 32);

    const execId = `EXEC-${String(executions.length + 146).padStart(6, '0')}`;
    
    let whereClause = `WHERE block_number BETWEEN ${start} AND ${end}`;
    if (statusFilter === 'Successful') whereClause += `\nAND status = 1`;
    if (statusFilter === 'Failed') whereClause += `\nAND status = 0`;
    if (addressFilter === 'Sender') whereClause += `\nAND from_address IS NOT NULL`;

    let generatedSql = metric.sql_template
      ? metric.sql_template.replace('{start_block}', start).replace('{end_block}', end)
      : `SELECT COUNT(*)\nFROM transactions\n${whereClause};`;

    const newExecution = {
      execution_id: execId,
      metric_id: metric.metric_id,
      metric_name: metric.metric_name,
      query: generatedSql,
      filters: { status: statusFilter, address_type: addressFilter },
      execution_time: new Date().toISOString(),
      status: 'COMPLETED',
      reproducibility: 'Reproducible',
      original_execution_id: null,
      context: {
        data_id: `CTX-${execId.replace('EXEC-', '')}`,
        dataset_name: dataset.name,
        dataset_version: datasetVersion,
        start_block: start,
        end_block: end,
        start_time: '2023-09-15T00:00:00Z',
        end_time: '2023-09-22T23:59:59Z'
      },
      result: {
        result_id: `RES-${execId.replace('EXEC-', '')}`,
        result_value: rawValue,
        formatted_value: rawValue.toLocaleString(),
        unit: metric.unit,
        result_hash: hexHash
      }
    };

    executions = [newExecution, ...executions];
    setStored('cb_executions', executions);
    return newExecution;
  },

  // Reproducibility Check Engine (MySQL Backed)
  reRunExecution: async (originalExecId, overrideParams = {}) => {
    try {
      const res = await fetch(`${API_BASE_URL}/executions/rerun`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalExecId, overrideParams })
      });
      if (res.ok) {
        const data = await res.json();
        executions = [data.reExecution, ...executions];
        setStored('cb_executions', executions);
        return data;
      }
    } catch (e) {
      console.warn('Using local reRunExecution fallback:', e);
    }

    // Fallback local rerun logic
    const original = executions.find(e => e.execution_id === originalExecId) || executions[0];
    const metric = metrics.find(m => m.metric_id === original.metric_id) || metrics[0];

    const datasetVersion = overrideParams.datasetVersion || original.context.dataset_version;
    const statusFilter = overrideParams.statusFilter || original.filters.status;
    const addressFilter = overrideParams.addressFilter || original.filters.address_type;
    const startBlock = overrideParams.startBlock || original.context.start_block;
    const endBlock = overrideParams.endBlock || original.context.end_block;

    const isDatasetVersionSame = datasetVersion === original.context.dataset_version;
    const isStatusSame = statusFilter === original.filters.status;
    const isAddressSame = addressFilter === original.filters.address_type;
    const isBlocksSame = startBlock === original.context.start_block && endBlock === original.context.end_block;

    const isIdentical = isDatasetVersionSame && isStatusSame && isAddressSame && isBlocksSame;

    let newResultValue = original.result.result_value;
    let newResultHash = original.result.result_hash;

    if (!isIdentical) {
      let multiplier = 1.0;
      if (!isDatasetVersionSame) multiplier *= 0.936;
      if (!isStatusSame) multiplier *= 1.05;
      if (!isBlocksSame) multiplier *= 0.9;
      newResultValue = Math.round(original.result.result_value * multiplier);
      
      const seed = `${originalExecId}-rerun-${datasetVersion}-${newResultValue}`;
      let hashNum = 0;
      for (let i = 0; i < seed.length; i++) hashNum = ((hashNum << 5) - hashNum) + seed.charCodeAt(i);
      newResultHash = '0x' + Math.abs(hashNum).toString(16).padStart(8, '0') + 'ffe887766554433221100';
    }

    const isReproducible = isIdentical && (newResultValue === original.result.result_value);
    const reExecId = `EXEC-${String(executions.length + 146).padStart(6, '0')}`;

    const reExecution = {
      execution_id: reExecId,
      original_execution_id: original.execution_id,
      metric_id: original.metric_id,
      metric_name: original.metric_name,
      query: original.query,
      filters: { status: statusFilter, address_type: addressFilter },
      execution_time: new Date().toISOString(),
      status: 'COMPLETED',
      reproducibility: isReproducible ? 'Reproducible' : 'Mismatch',
      context: {
        data_id: `CTX-${reExecId.replace('EXEC-', '')}`,
        dataset_name: original.context.dataset_name,
        dataset_version: datasetVersion,
        start_block: startBlock,
        end_block: endBlock,
        start_time: original.context.start_time,
        end_time: original.context.end_time
      },
      result: {
        result_id: `RES-${reExecId.replace('EXEC-', '')}`,
        result_value: newResultValue,
        formatted_value: newResultValue.toLocaleString(),
        unit: original.result.unit,
        result_hash: newResultHash
      },
      mismatch_details: isReproducible ? null : {
        original_result: original.result.formatted_value,
        re_execution_result: newResultValue.toLocaleString(),
        difference: (newResultValue >= original.result.result_value ? '+' : '') + (newResultValue - original.result.result_value).toLocaleString(),
        variances: [
          { parameter: 'Metric Definition', status: 'Match', original: metric.metric_name + ' v' + metric.version, new: metric.metric_name + ' v' + metric.version },
          { parameter: 'Query SQL', status: 'Match', original: 'Identical Query', new: 'Identical Query' },
          { parameter: 'Dataset Version', status: isDatasetVersionSame ? 'Match' : 'Mismatch', original: original.context.dataset_version, new: datasetVersion },
          { parameter: 'Block Range', status: isBlocksSame ? 'Match' : 'Mismatch', original: `${original.context.start_block} - ${original.context.end_block}`, new: `${startBlock} - ${endBlock}` },
          { parameter: 'Filters', status: (isStatusSame && isAddressSame) ? 'Match' : 'Mismatch', original: `${original.filters.status} / ${original.filters.address_type}`, new: `${statusFilter} / ${addressFilter}` }
        ]
      }
    };

    executions = [reExecution, ...executions];
    setStored('cb_executions', executions);
    return { reExecution, original };
  },

  getComparisonPresets: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/comparison-presets`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Using local comparison presets fallback');
    }
    return COMPARISON_PRESETS;
  },

  getDashboardStats: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/stats`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Using local stats calculation fallback');
    }

    const totalMetrics = metrics.length;
    const totalExecutions = executions.length;
    const reproducibleCount = executions.filter(e => e.reproducibility === 'Reproducible').length;
    const mismatchCount = executions.filter(e => e.reproducibility === 'Mismatch').length;

    return {
      totalMetrics,
      totalExecutions,
      reproducibleCount,
      mismatchCount,
      reproducibilityRate: totalExecutions > 0 ? Math.round((reproducibleCount / totalExecutions) * 100) : 100
    };
  }
};
