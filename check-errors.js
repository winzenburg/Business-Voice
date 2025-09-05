import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Capture console errors
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log('Console error:', msg.text());
    }
  });
  
  page.on('pageerror', err => {
    console.log('Page error:', err.message);
  });
  
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(2000);
  
  // Get page content
  const content = await page.content();
  const rootContent = await page.locator('#root').innerHTML();
  
  console.log('Root content:', rootContent || 'EMPTY');
  
  await browser.close();
})();