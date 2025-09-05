import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Accessibility tests following WCAG 2.1 AA requirements
 * As specified in design-principles.md
 */

test.describe('Accessibility Tests - WCAG 2.1 AA Compliance', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('Dashboard view - No accessibility violations', async ({ page }) => {
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('Services view - No accessibility violations', async ({ page }) => {
    await page.getByRole('tab', { name: 'Services' }).click();
    await page.waitForTimeout(500);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('Analytics view - No accessibility violations', async ({ page }) => {
    await page.getByRole('tab', { name: 'Analytics' }).click();
    await page.waitForTimeout(500);

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('Keyboard navigation - Full traversal', async ({ page }) => {
    // Test tab navigation through all interactive elements
    const focusableElements = await page.locator('button, [role="tab"], a[href]').count();
    
    for (let i = 0; i < focusableElements; i++) {
      await page.keyboard.press('Tab');
      const focusedElement = await page.locator(':focus');
      await expect(focusedElement).toBeVisible();
      await expect(focusedElement).toHaveCSS('outline-width', '2px');
    }
  });

  test('ARIA attributes - Proper implementation', async ({ page }) => {
    // Check navigation tabs have proper ARIA
    const tabs = page.locator('[role="tab"]');
    const tabCount = await tabs.count();
    
    for (let i = 0; i < tabCount; i++) {
      const tab = tabs.nth(i);
      await expect(tab).toHaveAttribute('aria-selected', /true|false/);
    }

    // Check buttons have proper labels
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    
    for (let i = 0; i < buttonCount; i++) {
      const button = buttons.nth(i);
      const text = await button.textContent();
      const ariaLabel = await button.getAttribute('aria-label');
      
      // Button should have either visible text or aria-label
      expect(text || ariaLabel).toBeTruthy();
    }
  });

  test('Color contrast - Meets WCAG AA standards', async ({ page }) => {
    // Use axe to specifically check color contrast
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2aa'])
      .include('.responsive-metrics')
      .analyze();

    const contrastViolations = accessibilityScanResults.violations.filter(
      v => v.id === 'color-contrast'
    );
    
    expect(contrastViolations).toEqual([]);
  });

  test('Touch targets - Minimum 44x44px on mobile', async ({ page, isMobile }) => {
    if (!isMobile) {
      test.skip();
    }

    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    
    for (let i = 0; i < buttonCount; i++) {
      const button = buttons.nth(i);
      const box = await button.boundingBox();
      
      if (box) {
        expect(box.width).toBeGreaterThanOrEqual(44);
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
    }
  });

  test('Skip link - Available and functional', async ({ page }) => {
    // Focus the skip link
    await page.keyboard.press('Tab');
    
    const skipLink = page.locator('.skip-link');
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toHaveText(/Skip to main content/i);
    
    // Activate skip link
    await page.keyboard.press('Enter');
    
    // Verify focus moved to main content
    const mainContent = page.locator('#main-content');
    await expect(mainContent).toBeInViewport();
  });

  test('Loading states - Proper ARIA busy indicators', async ({ page }) => {
    // Check if loading buttons have proper aria-busy
    const buttons = page.locator('button[data-loading="true"]');
    const loadingButtonCount = await buttons.count();
    
    if (loadingButtonCount > 0) {
      for (let i = 0; i < loadingButtonCount; i++) {
        const button = buttons.nth(i);
        await expect(button).toHaveAttribute('aria-busy', 'true');
        await expect(button).toBeDisabled();
      }
    }
  });

  test('Form inputs - Proper labels and descriptions', async ({ page }) => {
    // Navigate to a view with form inputs
    await page.getByRole('tab', { name: 'Services' }).click();
    
    const inputs = page.locator('input, select, textarea');
    const inputCount = await inputs.count();
    
    for (let i = 0; i < inputCount; i++) {
      const input = inputs.nth(i);
      const id = await input.getAttribute('id');
      
      if (id) {
        // Check for associated label
        const label = page.locator(`label[for="${id}"]`);
        const labelCount = await label.count();
        
        // Input should have an associated label or aria-label
        if (labelCount === 0) {
          const ariaLabel = await input.getAttribute('aria-label');
          expect(ariaLabel).toBeTruthy();
        }
      }
    }
  });
});