import { test, expect} from '@playwright/test';

test('Search product successfully', async ({ page }) => {
    await page.goto('https://www.olx.co.id/');
    await page.waitForLoadState('domcontentloaded');
    // await page.getByRole('button', { name: 'Tidak Dulu' }).click();
    await page.getByRole('textbox', {name: 'Temukan Mobil, Handphone, dan lainnya ...'}).fill('audio');
    
    const listbox = page.getByRole('listbox');
    await expect(listbox).toBeVisible();
    const option = page.getByRole('option', { name: 'Audio mobil' });
    await expect(option).toBeVisible(); // tunggu dropdown muncul
    await option.hover();
    await option.click();
    await expect(page).toHaveURL(/audio-mobil/);
})
