import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    message: 'HR4AL.co Local Server is running!'
  });
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'HR4AL.co API is working!',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    endpoints: {
      '/api': 'Main API endpoint',
      '/api/test': 'Test endpoint',
      '/api/scrape': 'Python scraper endpoint'
    }
  });
});

// Import the real API handler
import apiHandler from './api/index.js';

// Main API endpoint - use real scraping
app.get('/api', (req, res) => {
  apiHandler(req, res);
});

// Serve static files
app.use(express.static(__dirname));

// Start server
app.listen(PORT, () => {
  console.log(`🚀 HR4AL.co Local Server running on http://localhost:${PORT}`);
  console.log(`📊 API Endpoints:`);
  console.log(`   - GET /health - Health check`);
  console.log(`   - GET /api - Main API endpoint`);
  console.log(`   - GET /api/test - Test endpoint`);
  console.log(`\n🔗 Test URLs:`);
  console.log(`   http://localhost:${PORT}/health`);
  console.log(`   http://localhost:${PORT}/api/test`);
  console.log(`   http://localhost:${PORT}/api`);
  console.log(`   http://localhost:${PORT}/`);
  console.log(`   http://localhost:${PORT}/demo`);
});
