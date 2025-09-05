import { test, expect } from '@playwright/test';

test('Debug AI Recommendations card button overlap', async ({ page }) => {
  // Navigate to the dashboard
  await page.goto('http://localhost:5173');
  
  // Wait for the page to load and components to render
  await page.waitForLoadState('networkidle');
  
  // Take a full page screenshot
  await page.screenshot({ 
    path: 'tests/visual/dashboard-full.png',
    fullPage: true 
  });
  
  // Focus on the AI Recommendations section
  const recommendationsCard = page.locator('text=AI Recommendations').locator('..').locator('..');
  
  // Take a screenshot of just the recommendations card
  await recommendationsCard.screenshot({ 
    path: 'tests/visual/recommendations-card.png' 
  });
  
  // Get the bounding box of the recommendations card
  const cardBoundingBox = await recommendationsCard.boundingBox();
  console.log('Recommendations card dimensions:', cardBoundingBox);
  
  // Look for buttons within the recommendations card
  const buttons = recommendationsCard.locator('button');
  const buttonCount = await buttons.count();
  console.log('Number of buttons in recommendations card:', buttonCount);
  
  // Check each button's position and dimensions
  for (let i = 0; i < buttonCount; i++) {
    const button = buttons.nth(i);
    const buttonBox = await button.boundingBox();
    const buttonText = await button.textContent();
    console.log(`Button ${i + 1}: "${buttonText}" - Position:`, buttonBox);
    
    // Highlight the button for visual debugging
    await button.evaluate((el) => {
      el.style.border = '2px solid red';
      el.style.backgroundColor = 'rgba(255, 0, 0, 0.1)';
    });
  }
  
  // Take another screenshot with highlighted buttons
  await recommendationsCard.screenshot({ 
    path: 'tests/visual/recommendations-card-highlighted.png' 
  });
  
  // Check for overlapping elements
  const cardElements = recommendationsCard.locator('*').all();
  const elements = await cardElements;
  
  for (const element of elements) {
    const box = await element.boundingBox();
    if (box) {
      const tagName = await element.evaluate(el => el.tagName.toLowerCase());
      const className = await element.evaluate(el => el.className);
      console.log(`Element ${tagName}.${className}:`, box);
    }
  }
  
  // Measure spacing between elements
  const recommendations = recommendationsCard.locator('[class*="border"][class*="rounded"]');
  const recCount = await recommendations.count();
  
  for (let i = 0; i < recCount; i++) {
    const rec = recommendations.nth(i);
    const recBox = await rec.boundingBox();
    console.log(`Recommendation ${i + 1} dimensions:`, recBox);
    
    // Check if buttons within this recommendation are properly positioned
    const recButtons = rec.locator('button');
    const recButtonCount = await recButtons.count();
    
    for (let j = 0; j < recButtonCount; j++) {
      const button = recButtons.nth(j);
      const buttonBox = await button.boundingBox();
      const isVisible = await button.isVisible();
      const isIntersecting = recBox && buttonBox && 
        (buttonBox.x + buttonBox.width > recBox.x + recBox.width ||
         buttonBox.y + buttonBox.height > recBox.y + recBox.height);
      
      console.log(`Button in rec ${i + 1}: visible=${isVisible}, overlapping=${isIntersecting}`);
    }
  }
});