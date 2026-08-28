import { test, expect } from '@playwright/test';

// Signal: the <title> element set in the server-rendered HTML.
// The SLIMS staging app is a React SPA with an empty <div id="root">, so the
// page title is the most reliable, immediately-available success indicator.
test('staging smoke test loads the SLIMS homepage', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('SLIMS');
});
