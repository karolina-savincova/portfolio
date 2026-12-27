import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('');

  await expect(page).toHaveTitle('Karolina Savincova');
});

test('next button change class on content div', async ({ page }) => {
  await page.goto('');

  const nextButton = page.locator('#next');
  const contentElement = page.locator('#content');

  const classesdBeforeClick = await contentElement.getAttribute('class');
  await nextButton.click();
  const classesdAfterClick = await contentElement.getAttribute('class');

  expect(classesdBeforeClick).not.toEqual(classesdAfterClick);
});

test('has LinkedIn link', async ({ page }) => {
  await page.goto('');

  const link = page.getByRole('link', { name: 'LinkedIn' });
  await expect(link).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/karolina-savincova/'
  );
  await expect(link).toHaveAttribute('target', '_blank');

  const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
  await popup.waitForLoadState('domcontentloaded');
  expect(popup.url()).toBe('https://www.linkedin.com/in/karolina-savincova');
});

test('has GitHub link', async ({ page }) => {
  await page.goto('');

  const link = page.getByRole('link', { name: 'GitHub' });
  await expect(link).toHaveAttribute(
    'href',
    'https://github.com/karolina-savincova'
  );
  await expect(link).toHaveAttribute('target', '_blank');

  const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
  await popup.waitForLoadState('domcontentloaded');
  expect(popup.url()).toBe('https://github.com/karolina-savincova');
});
