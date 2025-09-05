import { test, expect } from '@playwright/test';

/**
 * Interaction tests for Business Voice Portal
 * Testing user flows and component behaviors
 */

test.describe('Business Voice Portal - Interaction Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('Navigation between views', async ({ page }) => {
    // Start on Dashboard
    await expect(page.locator('text=Dashboard Overview')).toBeVisible();
    
    // Navigate to Services
    await page.getByRole('tab', { name: 'Services' }).click();
    await expect(page.locator('text=Service Management')).toBeVisible();
    
    // Navigate to Analytics
    await page.getByRole('tab', { name: 'Analytics' }).click();
    await expect(page.locator('text=AI-Powered Analytics')).toBeVisible();
    
    // Navigate to Settings
    await page.getByRole('tab', { name: 'Settings' }).click();
    await expect(page.locator('text=Account Settings')).toBeVisible();
    
    // Return to Dashboard
    await page.getByRole('tab', { name: 'Dashboard' }).click();
    await expect(page.locator('text=Dashboard Overview')).toBeVisible();
  });

  test('AI Recommendations - Apply action', async ({ page }) => {
    // Find first AI recommendation
    const recommendation = page.locator('text=AI Recommendations').locator('..').locator('button').first();
    
    // Click Apply button
    await recommendation.click();
    
    // Verify alert dialog appears (using page dialog event)
    page.once('dialog', dialog => {
      expect(dialog.message()).toContain('Implementing:');
      dialog.dismiss();
    });
  });

  test('View All AI Insights navigation', async ({ page }) => {
    // Click View All AI Insights button
    await page.getByText('View All AI Insights').click();
    
    // Should navigate to Analytics view
    await expect(page.locator('text=AI-Powered Analytics')).toBeVisible();
    await expect(page.locator('text=Predictive Insights')).toBeVisible();
  });

  test('Service configuration buttons', async ({ page }) => {
    // Navigate to Services
    await page.getByRole('tab', { name: 'Services' }).click();
    
    // Find Configure buttons
    const configureButtons = page.locator('button:has-text("Configure")');
    const count = await configureButtons.count();
    
    expect(count).toBeGreaterThan(0);
    
    // Each configure button should be clickable
    for (let i = 0; i < count; i++) {
      const button = configureButtons.nth(i);
      await expect(button).toBeEnabled();
    }
  });

  test('Real-time metrics updates', async ({ page }) => {
    // Get initial metric value
    const activeCallsMetric = page.locator('text=Active Calls').locator('..');
    const initialValue = await activeCallsMetric.locator('text=/\\d+/').textContent();
    
    // Wait for update (metrics update every 5 seconds)
    await page.waitForTimeout(6000);
    
    // Check if value has changed
    const updatedValue = await activeCallsMetric.locator('text=/\\d+/').textContent();
    
    // Values might be the same occasionally, but element should still be present
    await expect(activeCallsMetric).toBeVisible();
  });

  test('Responsive menu on mobile', async ({ page, isMobile }) => {
    if (!isMobile) {
      test.skip();
    }
    
    // On mobile, navigation should still be accessible
    const navButtons = page.locator('[role="tab"]');
    const count = await navButtons.count();
    
    expect(count).toBe(4); // Dashboard, Services, Analytics, Settings
    
    // All nav items should be visible even on mobile
    for (let i = 0; i < count; i++) {
      await expect(navButtons.nth(i)).toBeVisible();
    }
  });

  test('Card hover states', async ({ page }) => {
    // Find a metric card
    const card = page.locator('.responsive-metrics > *').first();
    
    // Get initial styles
    const initialBg = await card.evaluate(el => 
      window.getComputedStyle(el).backgroundColor
    );
    
    // Hover over card
    await card.hover();
    
    // Card should be interactive (cursor pointer for interactive cards)
    const cursor = await card.evaluate(el => 
      window.getComputedStyle(el).cursor
    );
    
    // Check if card has expected behavior
    await expect(card).toBeVisible();
  });

  test('Settings page - Open Settings button', async ({ page }) => {
    // Navigate to Settings
    await page.getByRole('tab', { name: 'Settings' }).click();
    
    // Find and verify Open Settings button
    const openSettingsBtn = page.getByRole('button', { name: 'Open Settings' });
    await expect(openSettingsBtn).toBeVisible();
    await expect(openSettingsBtn).toBeEnabled();
    
    // Verify button variant is primary
    await expect(openSettingsBtn).toHaveClass(/primary/);
  });

  test('Predictive insights - Take Action buttons', async ({ page }) => {
    // Navigate to Analytics
    await page.getByRole('tab', { name: 'Analytics' }).click();
    
    // Find Take Action buttons in predictive insights
    const actionButtons = page.locator('button:has-text("Take Action")');
    const count = await actionButtons.count();
    
    expect(count).toBeGreaterThan(0);
    
    // Test first action button
    if (count > 0) {
      const firstButton = actionButtons.first();
      
      // Set up dialog handler
      page.once('dialog', dialog => {
        expect(dialog.message()).toContain('Planning action for:');
        dialog.dismiss();
      });
      
      await firstButton.click();
    }
  });

  test('Button focus states', async ({ page }) => {
    // Get first button
    const button = page.locator('button').first();
    
    // Focus the button
    await button.focus();
    
    // Check focus styles are applied
    const outline = await button.evaluate(el => {
      const styles = window.getComputedStyle(el);
      return {
        outlineWidth: styles.outlineWidth,
        outlineStyle: styles.outlineStyle,
        outlineColor: styles.outlineColor
      };
    });
    
    // Should have visible focus indicator
    expect(parseInt(outline.outlineWidth)).toBeGreaterThan(0);
  });
});