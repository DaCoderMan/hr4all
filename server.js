import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Import the API handler
import apiHandler from './api/index.js';

// API routes
app.use('/api', (req, res) => {
  apiHandler(req, res);
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'HR4AL.co Local Server',
    version: '1.0.0'
  });
});

// Start server
app.listen(PORT, () => {
  console.log('🚀 HR4AL.co Local Server Started!');
  console.log(`📍 Server running at: http://localhost:${PORT}`);
  console.log(`🔗 API endpoint: http://localhost:${PORT}/api`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log('');
  console.log('✨ Features:');
  console.log('   • Real scraping from RSS feeds and APIs');
  console.log('   • Clickable news icons with links');
  console.log('   • Top 100 recruitment news');
  console.log('   • Career transition focus');
  console.log('');
  console.log('Press Ctrl+C to stop the server');
});
