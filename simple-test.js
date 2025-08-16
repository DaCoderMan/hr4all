import https from 'https';

// Test scraping from one source
async function testOneSource() {
  console.log('🧪 Testing scraping from Vagas.com...\n');
  
  const url = 'https://www.vagas.com.br/blog/';
  
  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'www.vagas.com.br',
      port: 443,
      path: '/blog/',
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'pt-BR,pt;q=0.9,en;q=0.8'
      },
      timeout: 10000
    };

    const req = https.request(options, (res) => {
      console.log(`Status: ${res.statusCode}`);
      console.log(`Headers:`, res.headers);
      
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        console.log(`Received ${data.length} characters`);
        
        // Look for career-related content
        const careerKeywords = ['entrevista', 'emprego', 'carreira', 'currículo', 'processo seletivo'];
        let foundArticles = 0;
        
        careerKeywords.forEach(keyword => {
          const regex = new RegExp(keyword, 'gi');
          const matches = data.match(regex);
          if (matches) {
            console.log(`Found ${matches.length} mentions of "${keyword}"`);
            foundArticles += matches.length;
          }
        });
        
        console.log(`Total career-related mentions: ${foundArticles}`);
        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.log(`Error: ${error.message}`);
      reject(error);
    });

    req.on('timeout', () => {
      req.destroy();
      console.log('Timeout');
      reject(new Error('Timeout'));
    });

    req.end();
  });
}

testOneSource().then(() => {
  console.log('✅ Test completed');
}).catch((error) => {
  console.log('❌ Test failed:', error.message);
});
