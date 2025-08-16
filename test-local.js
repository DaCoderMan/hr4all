import http from 'http';

const testUrls = [
  'http://localhost:3000/health',
  'http://localhost:3000/api',
  'http://localhost:3000/api/',
  'http://localhost:3000/'
];

function testUrl(url) {
  return new Promise((resolve, reject) => {
    const req = http.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        console.log(`\n✅ ${url}`);
        console.log(`Status: ${res.statusCode}`);
        console.log(`Response:`, data.substring(0, 500) + (data.length > 500 ? '...' : ''));
        resolve({ status: res.statusCode, data });
      });
    });
    
    req.on('error', (err) => {
      console.log(`\n❌ ${url}`);
      console.log(`Error:`, err.message);
      reject(err);
    });
    
    req.setTimeout(5000, () => {
      console.log(`\n⏰ ${url} - Timeout`);
      req.destroy();
      reject(new Error('Timeout'));
    });
  });
}

async function runTests() {
  console.log('🧪 Testing HR4AL.co Local Server...\n');
  
  for (const url of testUrls) {
    try {
      await testUrl(url);
    } catch (error) {
      console.log(`Failed to test ${url}:`, error.message);
    }
  }
  
  console.log('\n🎉 Local testing completed!');
}

runTests();
