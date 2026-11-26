# ChainVerify — Reproducible Blockchain Data Analytics Platform

> **One-Line Project Description:**  
> **A web-based platform for executing, recording, and verifying reproducible analytical metrics on continuous blockchain data through explicit data-context and semantic query tracking.**

---

## 📌 Project Overview

Blockchain data is continuous and non-stop. Researchers routinely calculate metrics such as **transaction count**, **transaction volume**, **active addresses**, **gas usage**, and **token transfers**. However, identical metric names frequently produce divergent numerical outputs when different definitions, transaction status filters, block ranges, or dataset versions are applied.

**ChainVerify** solves this reproducibility crisis by explicitly capturing:
1. **What the metric means** (Formal semantic definition & version)
2. **How the metric is calculated** (Exact SQL query statement)
3. **Which filters were applied** (Transaction status, address role)
4. **Which dataset was used** (Dataset name & Node state version)
5. **Block/Time range** (Start/End block height & timestamp)
6. **Execution conditions & final result** (Cryptographic output hash & status)

The platform allows any query to be re-executed under identical or modified parameters, providing side-by-side verification and diagnostic root-cause breakdown for result mismatches.

---

## 🏛 Architecture & Data Flow

```
  ┌──────────────────────┐
  │ Ethereum Blockchain  │ (Continuous On-Chain Data)
  └──────────┬───────────┘
             │
             ▼
  ┌──────────────────────┐
  │ Data Collection      │ (Archive Nodes / Ingest Engine)
  └──────────┬───────────┘
             │
             ▼
  ┌──────────────────────┐
  │     MySQL Database   │ (chainverify_db)
  │                      │ • metric_definition
  │                      │ • query_execution
  │                      │ • data_context
  │                      │ • result_record
  │                      │ • dataset
  │                      │ • comparison_preset
  └──────────┬───────────┘
             │ (mysql2 pool connection)
             ▼
  ┌──────────────────────┐
  │ Express.js Backend   │ (Port 5000 REST API)
  │                      │ • Metric API, Query Execution Engine,
  │                      │ • Reproducibility Diagnostic Engine
  └──────────┬───────────┘
             │ (HTTP JSON API)
             ▼
  ┌───────────────────────────────────────────┐
  │        React + Vite Frontend              │ (Port 3000)
  │                                           │
  │ • Dashboard           • Reproducibility   │
  │ • Metric Definitions  • Comparison        │
  │ • Query Builder       • Execution History │
  │ • Results             • Audit Logs        │
  └───────────────────────────────────────────┘
```

---

## 🖥 7 Core Pages

1. **Dashboard (`/`)**: Displays key system metrics (Total Metrics, Executions, Reproducible Rate, Mismatches), reproducibility trend charts, and recent query logs.
2. **Metric Definitions (`/metrics`)**: Catalog of formal mathematical metric definitions with an interactive modal to define custom metrics.
3. **Query Builder (`/builder`)**: Form for constructing analytical queries with live SQL preview and execution simulation.
4. **Query Results (`/results`)**: Detailed result viewer showing formatted value, dataset context, cryptographic output hash, and exact SQL executed.
5. **Reproducibility (`/reproducibility`)**: Re-runs past executions side-by-side, outputting `✓ RESULT REPRODUCIBLE` or `⚠ RESULT MISMATCH` with parameter variance diagnostics.
6. **Metric Comparison (`/comparison`)**: Compares Definition A vs Definition B on the exact same dataset to demonstrate how semantic changes alter analytical outputs.
7. **Execution History (`/history`)**: Complete audit log of all recorded analytical query runs.

---

## 🗄 Database Schema Blueprint (MySQL)

```sql
-- Metric Definition Table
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

-- Dataset Table
CREATE TABLE IF NOT EXISTS dataset (
    id VARCHAR(32) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    version VARCHAR(50) NOT NULL,
    description TEXT
);

-- Query Execution Table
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

-- Data Context Table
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

-- Result Record Table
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

-- Comparison Preset Table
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
```

---

## ⚡ REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Backend and MySQL database connection health check |
| `GET` | `/api/metrics` | Retrieve all registered metric definitions |
| `POST` | `/api/metrics` | Register a new formal metric definition |
| `GET` | `/api/datasets` | Retrieve available dataset node state versions |
| `GET` | `/api/executions` | Retrieve full execution history (joined with context & results) |
| `POST` | `/api/executions/execute` | Dynamic analytical query runner (calculates hash & stores in MySQL) |
| `POST` | `/api/executions/rerun` | Reproducibility diagnostic runner (compares parameter variances & stores result) |
| `GET` | `/api/comparison-presets` | Retrieve preset semantic comparison cases |
| `GET` | `/api/dashboard/stats` | Aggregated metrics & reproducibility rates |

---

## 🚀 Quickstart Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **MySQL**: v8.0 or higher running on port 3306

### 1. Database Configuration
Create or edit the `.env` file in the root directory:

```env
# Database Credentials
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=chainverify_db

# Backend Port
PORT=5000
```

### 2. Start the Backend Server (Express + MySQL)
```bash
npm run server
```
*Note: The backend will automatically create the database `chainverify_db`, construct all SQL tables, and populate initial seed data if empty.*

### 3. Start the Frontend Application (React + Vite)
In a separate terminal window:
```bash
npm run dev
```
Open `http://localhost:3000` in your web browser.

---

## 🛠 Tech Stack
- **Backend Framework**: Node.js + Express.js
- **Database Engine**: MySQL (`mysql2/promise` connection pool)
- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Vanilla Glassmorphic Dark-Mode Design System (CSS3)
- **Icons**: Lucide React
- **Data Visualization**: Recharts
