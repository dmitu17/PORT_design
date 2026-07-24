import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';

const baseUrl = 'https://mitudas.myportfolio.com';

const categories = {
  branding: [
    '/rooh-afza',
    '/kalatmak',
    '/dwellr'
  ],
  marketing: [
    '/editorial-magazine',
    '/brochure',
    '/social-media-post-1',
    '/typographic-self-discovery',
    '/storyboarding-procrastination',
    '/social-media-ads'
  ],
  uiux: [
    '/tax-ring-website',
    '/dwellr-1',
    '/dtc-ui',
    '/irctc-redesigning-app',
    '/e-learning-web-page'
  ]
};

async function scrapeProject(url) {
  try {
    const res = await fetch(`${baseUrl}${url}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const $ = cheerio.load(html);

    const title = $('.e2e-site-page-title').text().trim() || url.substring(1);
    const subtitle = $('.description').text().trim() || '';

    // Extract text
    const textSections = [];
    $('.project-module-text').each((i, el) => {
      textSections.push($(el).text().trim().replace(/\s+/g, ' '));
    });

    const caseStudyText = textSections.join('\n\n');

    // Extract images
    const images = [];
    $('.project-module-image img').each((i, el) => {
      let src = $(el).attr('data-src') || $(el).attr('src');
      if (src && !src.startsWith('data:')) {
        images.push(src);
      }
    });

    // Extract videos
    const videos = [];
    $('.project-module-video iframe').each((i, el) => {
        let src = $(el).attr('src');
        if (src) videos.push(src);
    });

    return {
      url: `${baseUrl}${url}`,
      title,
      subtitle,
      caseStudyText,
      heroImage: images.length > 0 ? images[0] : null,
      gallery: images.length > 1 ? images.slice(1) : [],
      videos,
      status: 'success'
    };
  } catch (error) {
    console.error(`Failed to scrape ${url}:`, error);
    return {
      url: `${baseUrl}${url}`,
      status: 'failed',
      error: error.message
    };
  }
}

async function run() {
  const inventory = {
    branding: [],
    marketing: [],
    uiux: []
  };

  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
  }

  const crawlLog = [];

  for (const [category, urls] of Object.entries(categories)) {
    const categoryData = [];
    for (const url of urls) {
      console.log(`Scraping ${url}...`);
      const projectData = await scrapeProject(url);
      
      crawlLog.push({
        url: projectData.url,
        status: projectData.status,
        missing: projectData.status === 'success' ? {
          heroImage: !projectData.heroImage,
          caseStudyText: !projectData.caseStudyText,
          gallery: projectData.gallery.length === 0
        } : null
      });

      projectData.category = category;
      categoryData.push(projectData);
      
      inventory[category].push({
        title: projectData.title,
        status: projectData.status,
        hasHero: !!projectData.heroImage,
        hasText: !!projectData.caseStudyText,
        hasGallery: projectData.gallery.length > 0
      });
      
      // Delay to be polite
      await new Promise(r => setTimeout(r, 500));
    }
    fs.writeFileSync(path.join(dataDir, `${category}.json`), JSON.stringify(categoryData, null, 2));
  }

  fs.writeFileSync(path.join(dataDir, 'inventory.json'), JSON.stringify({ inventory, crawlLog }, null, 2));
  console.log('Scraping complete. Data saved to data/ directory.');
}

run();
