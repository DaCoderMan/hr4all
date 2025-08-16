import https from 'https';
import http from 'http';

// Function to fetch HTML content from a URL
async function fetchHTML(url) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const protocol = urlObj.protocol === 'https:' ? https : http;
    
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
      path: urlObj.pathname + urlObj.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      timeout: 8000
    };

    const req = protocol.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve(data);
      });
    });

    req.on('error', (error) => {
      console.log(`Error fetching ${url}:`, error.message);
      resolve(null);
    });

    req.on('timeout', () => {
      req.destroy();
      console.log(`Timeout fetching ${url}`);
      resolve(null);
    });

    req.end();
  });
}

// Function to extract articles from HTML
function extractArticlesFromHTML(html, sourceName) {
  const articles = [];
  
  if (!html) return articles;

  try {
    console.log(`Parsing HTML from ${sourceName}, length: ${html.length}`);
    
    // Strategy 1: Look for any links that might be articles
    const linkPattern = /<a[^>]*href=["']([^"']*)["'][^>]*>([^<]+)<\/a>/gi;
    
    let match;
    let articleIndex = 0;
    const seenTitles = new Set();

    while ((match = linkPattern.exec(html)) !== null && articleIndex < 50) {
      const link = match[1];
      const title = match[2].replace(/<[^>]*>/g, '').trim();
      
      if (title && title.length > 20 && title.length < 200 && !seenTitles.has(title.toLowerCase())) {
        seenTitles.add(title.toLowerCase());
        
        // Calculate relevance score
        const contentLower = title.toLowerCase();
        const careerKeywords = [
          'entrevista', 'emprego', 'carreira', 'currículo', 'curriculo', 'processo seletivo',
          'recolocação', 'recolocacao', 'networking', 'linkedin', 'vagas', 'trabalho',
          'recrutamento', 'seleção', 'selecao', 'candidato', 'candidata', 'rh', 'recursos humanos',
          'como', 'dicas', 'guia', 'tutorial', 'passo a passo', 'estratégias', 'dicas'
        ];
        
        const relevanceScore = careerKeywords.filter(keyword => 
          contentLower.includes(keyword)
        ).length;

        // Accept articles with any relevance or if they look like article titles
        if (relevanceScore > 0 || 
            (title.includes(' ') && title.length > 30 && 
             (title.includes('como') || title.includes('dicas') || title.includes('guia') || 
              title.includes('2024') || title.includes('2025') || title.includes('emprego') || 
              title.includes('carreira') || title.includes('trabalho')))) {
          
          articles.push({
            title: title,
            source: sourceName,
            url: link,
            relevance_score: relevanceScore
          });

          articleIndex++;
          console.log(`Found article: ${title.substring(0, 50)}...`);
        }
      }
    }

  } catch (error) {
    console.log(`Error extracting articles from ${sourceName}:`, error.message);
  }

  return articles;
}

// Test scraping
async function testScraping() {
  console.log('🧪 Testing scraping functionality...\n');
  
  const testUrl = 'https://www.vagas.com.br/';
  
  try {
    console.log(`Fetching from ${testUrl}...`);
    const html = await fetchHTML(testUrl);
    
    if (html) {
      console.log(`Received HTML, length: ${html.length}`);
      console.log(`First 500 chars: ${html.substring(0, 500)}`);
      
      const articles = extractArticlesFromHTML(html, 'Vagas.com');
      console.log(`\nFound ${articles.length} articles:`);
      
      articles.forEach((article, index) => {
        console.log(`${index + 1}. ${article.title} (Score: ${article.relevance_score})`);
      });
    } else {
      console.log('No HTML received');
    }
  } catch (error) {
    console.log('Error:', error.message);
  }
}

testScraping();
