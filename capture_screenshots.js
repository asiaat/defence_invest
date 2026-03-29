const puppeteer = require('puppeteer-core');
const path = require('path');

const urls = [
  {
    url: 'https://news.err.ee/1609824777/security-service-warns-fsb-trying-to-recruit-estonians-at-russian-border',
    filename: '01_fsb_recruiting_estonians_at_border.png'
  },
  {
    url: 'https://news.err.ee/1609811685/narva-resident-handed-5-year-jail-term-for-collaborating-with-russia-s-fsb',
    filename: '02_narva_resident_5year_fsb_collaboration.png'
  },
  {
    url: 'https://news.err.ee/1609824438/russia-s-gru-parcel-bomb-operation-traced-to-estonia',
    filename: '03_gru_parcel_bomb_estonia.png'
  },
  {
    url: 'https://news.err.ee/1609445381/russian-military-intelligence-organized-cyberattacks-against-estonian-institutions',
    filename: '04_gru_cyberattacks_estonian_institutions.png'
  },
  {
    url: 'https://news.err.ee/1609822980/estonian-defense-league-member-jailed-for-collaborating-with-russian-intellegence',
    filename: '05_estonian_defense_league_member_russian_intel.png'
  }
];

const outputDir = path.join(__dirname, '.tmp/osint/evidence/20260311_fsb_gru_narva/screenshots');

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1280,800', '--disable-gpu', '--disable-dev-shm-usage']
  });
  
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  
  for (const item of urls) {
    try {
      console.log(`Capturing: ${item.url}`);
      await page.goto(item.url, { waitUntil: 'networkidle2', timeout: 30000 });
      const filepath = path.join(outputDir, item.filename);
      await page.screenshot({ path: filepath, fullPage: true });
      console.log(`Saved: ${filepath}`);
    } catch (err) {
      console.error(`Error capturing ${item.url}: ${err.message}`);
    }
  }
  
  await browser.close();
  console.log('All captures complete!');
})();
