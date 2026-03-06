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
});

test('Success go to product detail page for last item', {tag: '@tokped'},async ({ page }) => {
    await page.goto('https://www.tokopedia.com/');
    await page.waitForLoadState('domcontentloaded');
    
    const listProduct = page.locator('div[data-testid="tblHomeRecomProduct"] .css-nj37x7');
    // const targetIndex = 54;
    // let previousCount = 0;

    const loadMoreBtn = page.getByRole('button', {name: 'Muat Lebih Banyak'});
    // while(!(await loadMoreBtn.isVisible())){
    //     await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    // };

    for (let i = 0; i < 10; i++) {
    await page.mouse.wheel(0, 2000);

    // jika tombol muncul langsung stop
    if (await loadMoreBtn.isVisible().catch(() => false)) {
      break;
    }
  }

    await expect(loadMoreBtn).toBeVisible();
    const lastProduct = listProduct.last();
    await lastProduct.scrollIntoViewIfNeeded();
    await expect(lastProduct).toBeVisible();
    await lastProduct.click();
    // while(await listProduct.count() <= targetIndex) {
    //     await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    // };

    // const product55 = listProduct.nth(targetIndex);
    // await product55.scrollIntoViewIfNeeded();
    // await expect(product55).toBeVisible();
    // await product55.click();
    // await page.locator('a[href="https://www.tokopedia.com/white-inc/mega-white-inc-alpha-glowhite-body-lotion-whitening-moisturizing-body-cream-body-lotion-menghidrasi-kulit-1731639124207765459"]').click();
    // await expect(page).toHaveURL('https://www.tokopedia.com/white-inc/mega-white-inc-alpha-glowhite-body-lotion-whitening-moisturizing-body-cream-body-lotion-menghidrasi-kulit-1731639124207765459?t_id=1772750749250&t_st=1&t_pp=homepage&t_efo=pure_goods_card&t_ef=homepage&t_sm=rec_homepage_outer_flow&t_spt=homepage');
    
});
