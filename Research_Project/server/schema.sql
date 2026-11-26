-- ChainVerify MySQL Database Schema Blueprint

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

CREATE TABLE IF NOT EXISTS dataset (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    version VARCHAR(50) NOT NULL,
    description TEXT
);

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
