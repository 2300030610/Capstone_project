import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/api.js';
import initializeDatabase from './config/initDb.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', apiRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'ChainVerify Backend API',
    status: 'Running',
    database: process.env.DB_NAME || 'chainverify_db',
    version: '1.0.0'
  });
});

// Start Server and Initialize Database
async function startServer() {
  try {
    console.log('[Server] Connecting to MySQL and initializing schema...');
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`====================================================`);
      console.log(`🚀 ChainVerify MySQL Backend Server active on port ${PORT}`);
      console.log(`📡 Base API URL: http://localhost:${PORT}/api`);
      console.log(`====================================================`);
    });
  } catch (error) {
    console.error('❌ Failed to start server due to DB connection error:', error.message);
    console.log('⚠️ Running Express server with fallback mode...');
    app.listen(PORT, () => {
      console.log(`🚀 ChainVerify Backend Server active on port ${PORT} (Fallback Mode)`);
    });
  }
}

startServer();
