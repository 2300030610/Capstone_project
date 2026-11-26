import { getPool, ensureDatabaseExists } from './db.js';

const INITIAL_METRICS = [
  {
    metric_id: 'MTR-001',
    metric_name: 'Daily Active Addresses',
    definition: 'Unique successful transaction senders in a given block interval',
    description: 'Number of unique wallet or contract addresses that initiated at least one successful transaction during the specified block range.',
    unit: 'Addresses',
    version: '1.0',
    sql_template: `SELECT COUNT(DISTINCT from_address)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-01 10:00:00'
  },
  {
    metric_id: 'MTR-002',
    metric_name: 'Total Transaction Count',
    definition: 'Total number of transaction records mined into blocks',
    description: 'Counts all transactions included in blocks within the target range regardless of success status or contract interaction.',
    unit: 'Transactions',
    version: '1.1',
    sql_template: `SELECT COUNT(*)\nFROM transactions\nWHERE block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-02 11:30:00'
  },
  {
    metric_id: 'MTR-003',
    metric_name: 'Transaction Volume',
    definition: 'Sum of Native Token (ETH) transferred in successful transactions',
    description: 'Aggregates the gross ETH value transferred across all non-zero value transactions.',
    unit: 'ETH',
    version: '1.0',
    sql_template: `SELECT SUM(value / 1e18)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-03 14:15:00'
  },
  {
    metric_id: 'MTR-004',
    metric_name: 'Average Gas Used',
    definition: 'Mean gas units consumed per transaction',
    description: 'Calculates gas consumed per mined transaction to measure network execution intensity.',
    unit: 'Gas Units',
    version: '1.2',
    sql_template: `SELECT AVG(gas_used)\nFROM transactions\nWHERE block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-04 09:00:00'
  },
  {
    metric_id: 'MTR-005',
    metric_name: 'Token Transfer Count',
    definition: 'Number of ERC-20 log transfer events',
    description: 'Counts emitted Transfer(address,address,uint256) event logs across all smart contracts.',
    unit: 'Transfers',
    version: '2.0',
    sql_template: `SELECT COUNT(*)\nFROM token_transfers\nWHERE block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-05 16:45:00'
  },
  {
    metric_id: 'MTR-006',
    metric_name: 'Contract Interaction Count',
    definition: 'Transactions sent to smart contract recipient addresses',
    description: 'Filters transactions where the receiver contains bytecode (is a smart contract).',
    unit: 'Interactions',
    version: '1.0',
    sql_template: `SELECT COUNT(*)\nFROM transactions t\nJOIN addresses a ON t.to_address = a.address\nWHERE a.is_contract = TRUE\nAND t.block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-06 12:20:00'
  }
];

const DATASETS = [
  { id: 'eth-mainnet', name: 'Ethereum Mainnet', version: 'V1.2 Archive', description: 'Full node archive state with trace receipts and unpruned block logs' },
  { id: 'eth-pruned', name: 'Ethereum Mainnet', version: 'V1.0 Pruned', description: 'Lightweight pruned node dataset (state snapshots without full receipt traces)' },
  { id: 'polygon-mainnet', name: 'Polygon PoS', version: 'V2.1 Archive', description: 'Polygon sidechain full history and log event indexes' },
  { id: 'arbitrum-one', name: 'Arbitrum One', version: 'V1.0 Rollup', description: 'Layer 2 rollup batch state and sequencer transaction logs' }
];

const INITIAL_EXECUTIONS = [
  {
    execution_id: 'EXEC-000145',
    metric_id: 'MTR-001',
    metric_name: 'Daily Active Addresses',
    query: `SELECT COUNT(DISTINCT from_address)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN 18000000 AND 18100000;`,
    filters: { status: 'Successful', address_type: 'Sender' },
    execution_time: '2026-09-15 08:23:10',
    status: 'COMPLETED',
    reproducibility: 'Reproducible',
    original_execution_id: null,
    mismatch_details: null,
    context: {
      data_id: 'CTX-145',
      dataset_name: 'Ethereum Mainnet',
      dataset_version: 'V1.2 Archive',
      start_block: 18000000,
      end_block: 18100000,
      start_time: '2023-09-15T00:00:00Z',
      end_time: '2023-09-22T23:59:59Z'
    },
    result: {
      result_id: 'RES-145',
      result_value: 52431,
      formatted_value: '52,431',
      unit: 'Addresses',
      result_hash: '0x8f4b29a1c7e9d4023b123456789abcdef0123456'
    }
  },
  {
    execution_id: 'EXEC-000144',
    metric_id: 'MTR-002',
    metric_name: 'Total Transaction Count',
    query: `SELECT COUNT(*)\nFROM transactions\nWHERE block_number BETWEEN 18000000 AND 18100000;`,
    filters: { status: 'All', address_type: 'All' },
    execution_time: '2026-09-14 14:10:05',
    status: 'COMPLETED',
    reproducibility: 'Reproducible',
    original_execution_id: null,
    mismatch_details: null,
    context: {
      data_id: 'CTX-144',
      dataset_name: 'Ethereum Mainnet',
      dataset_version: 'V1.2 Archive',
      start_block: 18000000,
      end_block: 18100000,
      start_time: '2023-09-15T00:00:00Z',
      end_time: '2023-09-22T23:59:59Z'
    },
    result: {
      result_id: 'RES-144',
      result_value: 425310,
      formatted_value: '425,310',
      unit: 'Transactions',
      result_hash: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b'
    }
  },
  {
    execution_id: 'EXEC-000143',
    metric_id: 'MTR-004',
    metric_name: 'Average Gas Used',
    query: `SELECT AVG(gas_used)\nFROM transactions\nWHERE block_number BETWEEN 18000000 AND 18100000;`,
    filters: { status: 'All', address_type: 'All' },
    execution_time: '2026-09-14 11:05:40',
    status: 'COMPLETED',
    reproducibility: 'Mismatch',
    original_execution_id: 'EXEC-000100',
    mismatch_details: {
      original_result: '2,110,400',
      re_execution_result: '2,341,500',
      difference: '+231,100',
      variances: [
        { parameter: 'Metric Definition', status: 'Match', original: 'Average Gas Used v1.2', new: 'Average Gas Used v1.2' },
        { parameter: 'Query SQL', status: 'Match', original: 'AVG(gas_used)', new: 'AVG(gas_used)' },
        { parameter: 'Dataset Version', status: 'Mismatch', original: 'V1.2 Archive', new: 'V1.0 Pruned (Missing receipts)' },
        { parameter: 'Block Range', status: 'Match', original: '18M – 18.1M', new: '18M – 18.1M' },
        { parameter: 'Filters', status: 'Match', original: 'All', new: 'All' }
      ]
    },
    context: {
      data_id: 'CTX-143',
      dataset_name: 'Ethereum Mainnet',
      dataset_version: 'V1.0 Pruned',
      start_block: 18000000,
      end_block: 18100000,
      start_time: '2023-09-15T00:00:00Z',
      end_time: '2023-09-22T23:59:59Z'
    },
    result: {
      result_id: 'RES-143',
      result_value: 2341500,
      formatted_value: '2,341,500',
      unit: 'Gas Units',
      result_hash: '0x999888777666555444333222111000aaabbbccc'
    }
  },
  {
    execution_id: 'EXEC-000142',
    metric_id: 'MTR-005',
    metric_name: 'Token Transfer Count',
    query: `SELECT COUNT(*)\nFROM token_transfers\nWHERE block_number BETWEEN 18000000 AND 18100000;`,
    filters: { status: 'All', address_type: 'All' },
    execution_time: '2026-09-13 16:40:00',
    status: 'COMPLETED',
    reproducibility: 'Reproducible',
    original_execution_id: null,
    mismatch_details: null,
    context: {
      data_id: 'CTX-142',
      dataset_name: 'Ethereum Mainnet',
      dataset_version: 'V1.2 Archive',
      start_block: 18000000,
      end_block: 18100000,
      start_time: '2023-09-15T00:00:00Z',
      end_time: '2023-09-22T23:59:59Z'
    },
    result: {
      result_id: 'RES-142',
      result_value: 81293,
      formatted_value: '81,293',
      unit: 'Transfers',
      result_hash: '0xeeff00112233445566778899aabbccddeeff0011'
    }
  }
];

const COMPARISON_PRESETS = [
  {
    title: 'Active Addresses Definition Variance',
    metric_name: 'Active Addresses',
    definitionA: {
      name: 'Definition A (Senders Only)',
      definition: 'Unique successful transaction senders',
      sql: `SELECT COUNT(DISTINCT from_address)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN 18000000 AND 18100000;`,
      result_value: 52431,
      formatted_value: '52,431',
      unit: 'Addresses',
      semantics: 'Counts only wallet addresses that signed and broadcasted successful transactions.'
    },
    definitionB: {
      name: 'Definition B (Senders + Receivers)',
      definition: 'Unique addresses that either sent or received transactions',
      sql: `SELECT COUNT(DISTINCT addr)\nFROM (\n  SELECT from_address AS addr FROM transactions WHERE block_number BETWEEN 18000000 AND 18100000\n  UNION\n  SELECT to_address AS addr FROM transactions WHERE block_number BETWEEN 18000000 AND 18100000\n);`,
      result_value: 71892,
      formatted_value: '71,892',
      unit: 'Addresses',
      semantics: 'Includes recipient addresses (e.g. passive vault deposits, multi-sig receivers).'
    },
    difference: '+19,461',
    percentage_change: '+37.1%',
    insight: 'Including recipient addresses expands the active user metric by 37.1%. Using Definition A vs B without disclosure distorts protocol user counts in research papers.'
  },
  {
    title: 'Transaction Status Filter Impact',
    metric_name: 'Transaction Count',
    definitionA: {
      name: 'Definition A (Successful Only)',
      definition: 'Transactions executed successfully (status = 1)',
      sql: `SELECT COUNT(*)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN 18000000 AND 18100000;`,
      result_value: 412050,
      formatted_value: '412,050',
      unit: 'Transactions',
      semantics: 'Excludes out-of-gas errors and reverted smart contract calls.'
    },
    definitionB: {
      name: 'Definition B (All Mined Transactions)',
      definition: 'All transactions included in mined blocks (status 0 and 1)',
      sql: `SELECT COUNT(*)\nFROM transactions\nWHERE block_number BETWEEN 18000000 AND 18100000;`,
      result_value: 425310,
      formatted_value: '425,310',
      unit: 'Transactions',
      semantics: 'Includes revert/failed transactions that still consumed block gas.'
    },
    difference: '+13,260',
    percentage_change: '+3.2%',
    insight: '3.2% of transactions in this block interval reverted. Failing to specify transaction status filter leads to incompatible throughput estimates.'
  }
];

export async function initializeDatabase() {
  try {
    await ensureDatabaseExists();
    const pool = getPool();

    // 1. Create Tables
    await pool.query(`
      CREATE TABLE IF NOT EXISTS metric_definition (
        metric_id VARCHAR(32) PRIMARY KEY,
        metric_name VARCHAR(100) NOT NULL,
        definition TEXT NOT NULL,
        description TEXT,
        unit VARCHAR(30) NOT NULL,
        version VARCHAR(10) NOT NULL,
        sql_template TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS dataset (
        id VARCHAR(32) PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        version VARCHAR(50) NOT NULL,
        description TEXT
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS query_execution (
        execution_id VARCHAR(32) PRIMARY KEY,
        original_execution_id VARCHAR(32) NULL,
        metric_id VARCHAR(32) NOT NULL,
        metric_name VARCHAR(100) NOT NULL,
        query TEXT NOT NULL,
        filters JSON NOT NULL,
        execution_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status VARCHAR(20) DEFAULT 'COMPLETED',
        reproducibility VARCHAR(20) DEFAULT 'Reproducible',
        mismatch_details JSON NULL,
        FOREIGN KEY (metric_id) REFERENCES metric_definition(metric_id) ON DELETE CASCADE
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS data_context (
        data_id VARCHAR(32) PRIMARY KEY,
        execution_id VARCHAR(32) NOT NULL UNIQUE,
        dataset_name VARCHAR(100) NOT NULL,
        dataset_version VARCHAR(50) NOT NULL,
        start_block BIGINT NOT NULL,
        end_block BIGINT NOT NULL,
        start_time VARCHAR(50) NULL,
        end_time VARCHAR(50) NULL,
        FOREIGN KEY (execution_id) REFERENCES query_execution(execution_id) ON DELETE CASCADE
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS result_record (
        result_id VARCHAR(32) PRIMARY KEY,
        execution_id VARCHAR(32) NOT NULL UNIQUE,
        result_value DECIMAL(36, 18) NOT NULL,
        formatted_value VARCHAR(100) NOT NULL,
        unit VARCHAR(30) NOT NULL,
        result_hash VARCHAR(66) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (execution_id) REFERENCES query_execution(execution_id) ON DELETE CASCADE
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS comparison_preset (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(150) NOT NULL,
        metric_name VARCHAR(100) NOT NULL,
        definition_a JSON NOT NULL,
        definition_b JSON NOT NULL,
        difference VARCHAR(50) NOT NULL,
        percentage_change VARCHAR(20) NOT NULL,
        insight TEXT NOT NULL
      );
    `);

    console.log('[Database] Schema tables initialized.');

    // 2. Seed Initial Metrics if empty
    const [metricsRows] = await pool.query('SELECT COUNT(*) as count FROM metric_definition');
    if (metricsRows[0].count === 0) {
      for (const m of INITIAL_METRICS) {
        await pool.query(
          `INSERT INTO metric_definition (metric_id, metric_name, definition, description, unit, version, sql_template, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [m.metric_id, m.metric_name, m.definition, m.description, m.unit, m.version, m.sql_template, m.created_at]
        );
      }
      console.log('[Database] Initial metric definitions seeded.');
    }

    // 3. Seed Datasets if empty
    const [datasetRows] = await pool.query('SELECT COUNT(*) as count FROM dataset');
    if (datasetRows[0].count === 0) {
      for (const d of DATASETS) {
        await pool.query(
          `INSERT INTO dataset (id, name, version, description) VALUES (?, ?, ?, ?)`,
          [d.id, d.name, d.version, d.description]
        );
      }
      console.log('[Database] Initial datasets seeded.');
    }

    // 4. Seed Executions, Data Contexts, and Results if empty
    const [execRows] = await pool.query('SELECT COUNT(*) as count FROM query_execution');
    if (execRows[0].count === 0) {
      for (const exec of INITIAL_EXECUTIONS) {
        await pool.query(
          `INSERT INTO query_execution (execution_id, original_execution_id, metric_id, metric_name, query, filters, execution_time, status, reproducibility, mismatch_details)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            exec.execution_id,
            exec.original_execution_id,
            exec.metric_id,
            exec.metric_name,
            exec.query,
            JSON.stringify(exec.filters),
            exec.execution_time,
            exec.status,
            exec.reproducibility,
            exec.mismatch_details ? JSON.stringify(exec.mismatch_details) : null
          ]
        );

        if (exec.context) {
          await pool.query(
            `INSERT INTO data_context (data_id, execution_id, dataset_name, dataset_version, start_block, end_block, start_time, end_time)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              exec.context.data_id,
              exec.execution_id,
              exec.context.dataset_name,
              exec.context.dataset_version,
              exec.context.start_block,
              exec.context.end_block,
              exec.context.start_time,
              exec.context.end_time
            ]
          );
        }

        if (exec.result) {
          await pool.query(
            `INSERT INTO result_record (result_id, execution_id, result_value, formatted_value, unit, result_hash, created_at)
             VALUES (?, ?, ?, ?, ?, ?, NOW())`,
            [
              exec.result.result_id,
              exec.execution_id,
              exec.result.result_value,
              exec.result.formatted_value,
              exec.result.unit,
              exec.result.result_hash
            ]
          );
        }
      }
      console.log('[Database] Initial executions and results seeded.');
    }

    // 5. Seed Comparison Presets if empty
    const [presetRows] = await pool.query('SELECT COUNT(*) as count FROM comparison_preset');
    if (presetRows[0].count === 0) {
      for (const p of COMPARISON_PRESETS) {
        await pool.query(
          `INSERT INTO comparison_preset (title, metric_name, definition_a, definition_b, difference, percentage_change, insight)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            p.title,
            p.metric_name,
            JSON.stringify(p.definitionA),
            JSON.stringify(p.definitionB),
            p.difference,
            p.percentage_change,
            p.insight
          ]
        );
      }
      console.log('[Database] Initial comparison presets seeded.');
    }

    console.log('[Database] Complete initialization successful.');
  } catch (error) {
    console.error('[Database Error] Initialization failed:', error);
    throw error;
  }
}

export default initializeDatabase;
