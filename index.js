const puppeteer = require('puppeteer');

(async () => {
  try {
    // Launch browser in headless mode for cloud
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage'
      ]
    });

    const page = await browser.newPage();

    // Example: navigate to a page
    await page.goto('https://example.com', { waitUntil: 'networkidle2' });

    // Get page title
    const title = await page.title();
    console.log(`Page title: ${title}`);

    await browser.close();
  } catch (error) {
    console.error('Error running Puppeteer:', error);
    process.exit(1);
  }
})();
