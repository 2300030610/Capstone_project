export const INITIAL_METRICS = [
  {
    metric_id: 'MTR-001',
    metric_name: 'Daily Active Addresses',
    definition: 'Unique successful transaction senders in a given block interval',
    description: 'Number of unique wallet or contract addresses that initiated at least one successful transaction during the specified block range.',
    unit: 'Addresses',
    version: '1.0',
    sql_template: `SELECT COUNT(DISTINCT from_address)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-01T10:00:00Z'
  },
  {
    metric_id: 'MTR-002',
    metric_name: 'Total Transaction Count',
    definition: 'Total number of transaction records mined into blocks',
    description: 'Counts all transactions included in blocks within the target range regardless of success status or contract interaction.',
    unit: 'Transactions',
    version: '1.1',
    sql_template: `SELECT COUNT(*)\nFROM transactions\nWHERE block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-02T11:30:00Z'
  },
  {
    metric_id: 'MTR-003',
    metric_name: 'Transaction Volume',
    definition: 'Sum of Native Token (ETH) transferred in successful transactions',
    description: 'Aggregates the gross ETH value transferred across all non-zero value transactions.',
    unit: 'ETH',
    version: '1.0',
    sql_template: `SELECT SUM(value / 1e18)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-03T14:15:00Z'
  },
  {
    metric_id: 'MTR-004',
    metric_name: 'Average Gas Used',
    definition: 'Mean gas units consumed per transaction',
    description: 'Calculates gas consumed per mined transaction to measure network execution intensity.',
    unit: 'Gas Units',
    version: '1.2',
    sql_template: `SELECT AVG(gas_used)\nFROM transactions\nWHERE block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-04T09:00:00Z'
  },
  {
    metric_id: 'MTR-005',
    metric_name: 'Token Transfer Count',
    definition: 'Number of ERC-20 log transfer events',
    description: 'Counts emitted Transfer(address,address,uint256) event logs across all smart contracts.',
    unit: 'Transfers',
    version: '2.0',
    sql_template: `SELECT COUNT(*)\nFROM token_transfers\nWHERE block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-05T16:45:00Z'
  },
  {
    metric_id: 'MTR-006',
    metric_name: 'Contract Interaction Count',
    definition: 'Transactions sent to smart contract recipient addresses',
    description: 'Filters transactions where the receiver contains bytecode (is a smart contract).',
    unit: 'Interactions',
    version: '1.0',
    sql_template: `SELECT COUNT(*)\nFROM transactions t\nJOIN addresses a ON t.to_address = a.address\nWHERE a.is_contract = TRUE\nAND t.block_number BETWEEN {start_block} AND {end_block};`,
    created_at: '2026-09-06T12:20:00Z'
  }
];

export const INITIAL_EXECUTIONS = [
  {
    execution_id: 'EXEC-000145',
    metric_id: 'MTR-001',
    metric_name: 'Daily Active Addresses',
    query: `SELECT COUNT(DISTINCT from_address)\nFROM transactions\nWHERE status = 1\nAND block_number BETWEEN 18000000 AND 18100000;`,
    filters: {
      status: 'Successful',
      address_type: 'Sender'
    },
    execution_time: '2026-09-15T08:23:10Z',
    status: 'COMPLETED',
    reproducibility: 'Reproducible',
    original_execution_id: null,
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
    filters: {
      status: 'All',
      address_type: 'All'
    },
    execution_time: '2026-09-14T14:10:05Z',
    status: 'COMPLETED',
    reproducibility: 'Reproducible',
    original_execution_id: null,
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
    filters: {
      status: 'All',
      address_type: 'All'
    },
    execution_time: '2026-09-14T11:05:40Z',
    status: 'COMPLETED',
    reproducibility: 'Mismatch',
    original_execution_id: 'EXEC-000100',
    context: {
      data_id: 'CTX-143',
      dataset_name: 'Ethereum Mainnet',
      dataset_version: 'V1.0 Pruned', // Pruned dataset caused missing internal logs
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
    },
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
    }
  },
  {
    execution_id: 'EXEC-000142',
    metric_id: 'MTR-005',
    metric_name: 'Token Transfer Count',
    query: `SELECT COUNT(*)\nFROM token_transfers\nWHERE block_number BETWEEN 18000000 AND 18100000;`,
    filters: {
      status: 'All',
      address_type: 'All'
    },
    execution_time: '2026-09-13T16:40:00Z',
    status: 'COMPLETED',
    reproducibility: 'Reproducible',
    original_execution_id: null,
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

export const DATASETS = [
  { id: 'eth-mainnet', name: 'Ethereum Mainnet', version: 'V1.2 Archive', description: 'Full node archive state with trace receipts and unpruned block logs' },
  { id: 'eth-pruned', name: 'Ethereum Mainnet', version: 'V1.0 Pruned', description: 'Lightweight pruned node dataset (state snapshots without full receipt traces)' },
  { id: 'polygon-mainnet', name: 'Polygon PoS', version: 'V2.1 Archive', description: 'Polygon sidechain full history and log event indexes' },
  { id: 'arbitrum-one', name: 'Arbitrum One', version: 'V1.0 Rollup', description: 'Layer 2 rollup batch state and sequencer transaction logs' }
];

export const COMPARISON_PRESETS = [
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
