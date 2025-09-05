import { test, expect } from '@playwright/test';

/**
 * Visual regression tests for the Business Voice Portal
 * Following design system requirements from design-heuristics.yaml
 */

test.describe('Business Voice Portal - Visual Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for the app to fully load
    await page.waitForLoadState('networkidle');
  });

  test('Dashboard view - Full page screenshot', async ({ page }) => {
    // Ensure dashboard is selected
    await page.getByRole('tab', { name: 'Dashboard' }).click();
    await page.waitForTimeout(1000); // Wait for animations
    
    // Take full page screenshot
    await expect(page).toHaveScreenshot('dashboard-full.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('Dashboard - Key metrics cards', async ({ page }) => {
    const metricsSection = page.locator('.responsive-metrics').first();
    await expect(metricsSection).toBeVisible();
    
    await expect(metricsSection).toHaveScreenshot('dashboard-metrics.png', {
      animations: 'disabled',
    });
  });

  test('Dashboard - AI Assistant banner', async ({ page }) => {
    const aiBanner = page.locator('.p-6.mb-8').first();
    await expect(aiBanner).toBeVisible();
    
    await expect(aiBanner).toHaveScreenshot('ai-assistant-banner.png', {
      animations: 'disabled',
    });
  });

  test('Dashboard - Recent calls section', async ({ page }) => {
    const recentCalls = page.locator('text=Recent Calls').locator('..');
    await expect(recentCalls).toBeVisible();
    
    await expect(recentCalls).toHaveScreenshot('recent-calls.png', {
      animations: 'disabled',
    });
  });

  test('Dashboard - AI Recommendations sidebar', async ({ page }) => {
    const recommendations = page.locator('text=AI Recommendations').locator('..');
    await expect(recommendations).toBeVisible();
    
    await expect(recommendations).toHaveScreenshot('ai-recommendations.png', {
      animations: 'disabled',
    });
  });

  test('Services view - Full page', async ({ page }) => {
    await page.getByRole('tab', { name: 'Services' }).click();
    await page.waitForTimeout(1000);
    
    await expect(page).toHaveScreenshot('services-full.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('Analytics view - Full page with AI insights', async ({ page }) => {
    await page.getByRole('tab', { name: 'Analytics' }).click();
    await page.waitForTimeout(1000);
    
    await expect(page).toHaveScreenshot('analytics-full.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('Settings view - Full page', async ({ page }) => {
    await page.getByRole('tab', { name: 'Settings' }).click();
    await page.waitForTimeout(1000);
    
    await expect(page).toHaveScreenshot('settings-full.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  // Component-level visual tests
  test('Button variants - Design System', async ({ page }) => {
    // Click different buttons to show states
    const buttons = page.locator('button');
    const firstButton = buttons.first();
    
    // Capture hover state
    await firstButton.hover();
    await expect(firstButton).toHaveScreenshot('button-hover.png');
    
    // Capture focus state
    await firstButton.focus();
    await expect(firstButton).toHaveScreenshot('button-focus.png');
  });

  // Responsive design tests per viewports in design-heuristics.yaml
  test('Mobile responsive layout', async ({ page, isMobile }) => {
    if (!isMobile) {
      test.skip();
    }
    
    await expect(page).toHaveScreenshot('mobile-dashboard.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('Tablet responsive layout', async ({ page, viewport }) => {
    if (!viewport || viewport.width !== 768) {
      test.skip();
    }
    
    await expect(page).toHaveScreenshot('tablet-dashboard.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('Desktop responsive layout', async ({ page, viewport }) => {
    if (!viewport || viewport.width !== 1440) {
      test.skip();
    }
    
    await expect(page).toHaveScreenshot('desktop-dashboard.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  // Accessibility visual checks
  test('Focus indicators are visible', async ({ page }) => {
    // Tab through interactive elements
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveScreenshot('focus-indicator-1.png');
    
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveScreenshot('focus-indicator-2.png');
  });

  // Dark mode test (if implemented)
  test.skip('Dark mode theme', async ({ page }) => {
    // This would test dark mode when implemented
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
    });
    
    await expect(page).toHaveScreenshot('dark-mode-dashboard.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });
});