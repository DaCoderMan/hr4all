import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Test the scraping directly
app.get('/test-scraping', async (req, res) => {
  try {
    // Import the API handler
    const { default: apiHandler } = await import('./api/index.js');
    
    // Create mock request and response
    const mockReq = { method: 'GET' };
    const mockRes = {
      setHeader: (name, value) => {},
      status: (code) => ({ json: (data) => res.json(data) }),
      json: (data) => res.json(data),
      end: () => res.end()
    };
    
    await apiHandler(mockReq, mockRes);
    
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    message: 'Test server is running!'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🧪 Test server running on http://localhost:${PORT}`);
  console.log(`📊 Test endpoints:`);
  console.log(`   - GET /health - Health check`);
  console.log(`   - GET /test-scraping - Test scraping`);
  console.log(`\n🔗 Test URLs:`);
  console.log(`   http://localhost:${PORT}/health`);
  console.log(`   http://localhost:${PORT}/test-scraping`);
});
