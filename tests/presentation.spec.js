import { test, expect } from '@playwright/test';
import { SLIDE_META } from '../src/data/schemaMeta.js';

async function openPresentation(page) {
  await page.goto('./');
  await expect(page.locator('#slide-stage .slide-inner')).toBeVisible();
}

async function goToSlide(page, index) {
  await page.locator('#btn-grid').click();
  await page.locator(`#overview-grid [data-goto="${index}"]`).click();
  await expect(page.locator('#slide-counter')).toHaveText(
    `${String(index + 1).padStart(2, '0')} / ${String(SLIDE_META.length).padStart(2, '0')}`
  );
}

test('all slides render and local assets load under the Pages subdirectory', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await openPresentation(page);
  await expect(page.locator('#btn-prev')).toBeDisabled();
  for (let index = 0; index < SLIDE_META.length; index++) {
    await expect(page.locator('#slide-stage .slide-inner')).not.toBeEmpty();
    await expect(page.locator('#hud-chapter')).toHaveText(SLIDE_META[index].chapter);
    if (index < SLIDE_META.length - 1) await page.locator('#btn-next').click();
  }
  await expect(page.locator('#btn-next')).toBeDisabled();
  expect(errors).toEqual([]);
});

test('navigation, theme, notes and 3D controls', async ({ page }) => {
  await openPresentation(page);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#slide-counter')).toContainText('02 /');
  await page.keyboard.press('Home');
  await page.locator('#btn-theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('#btn-theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.locator('#btn-notes').click();
  await expect(page.locator('#notes-drawer')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#notes-drawer')).toBeHidden();
  await page.locator('#btn-3d-mode').click();
  await expect(page.locator('body')).toHaveClass(/mode-3d/);
  await page.keyboard.press('Escape');
  await expect(page.locator('body')).not.toHaveClass(/mode-3d/);
  await goToSlide(page, 4);
  await page.locator('[data-eer-mode="pp1"]').click();
  await expect(page.locator('[data-eer-mode="pp1"]')).toHaveClass(/active/);
  await page.locator('[data-eer-tab="compare"]').click();
  await expect(page.locator('[data-eer-tab="compare"]')).toHaveClass(/active/);
});

test('interactive examples and image viewer', async ({ page }) => {
  await openPresentation(page);
  await goToSlide(page, 7);
  await page.locator('[data-select-query]').nth(1).click();
  await expect(page.locator('[data-select-query]').nth(1)).toHaveClass(/active/);
  await goToSlide(page, 9);
  await page.locator('[data-trigger-sim="case1"]').click();
  await page.locator('[data-trigger-sim="case2"]').click();
  await page.locator('[data-trigger-sim="reset"]').click();
  await goToSlide(page, 11);
  await page.locator('[data-acid-step="rollback"]').click();
  await page.locator('[data-acid-step="commit"]').click();
  await goToSlide(page, 3);
  await page.locator('[data-lightbox]').first().click();
  await expect(page.locator('#lightbox-modal')).toBeVisible();
  await expect.poll(() => page.locator('#lightbox-img').evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(page.locator('#lightbox-modal')).toBeHidden();
});

test('presentation opens at a narrow viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openPresentation(page);
  await page.locator('#btn-next').click();
  await expect(page.locator('#slide-counter')).toContainText('02 /');
});
