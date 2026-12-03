const HomePage = require('../../po/pages/home.page');
const ProductPage = require('../../po/pages/product.page');

const homePage = new HomePage();
const productPage = new ProductPage();

describe('product tests', () => {
  beforeEach(async () => {
    await homePage.open();
  });

  it('Verify that a user can change the currency on the product page', async () => {
    const defaultCurrencySign = '$';
    const euroCurrencySign = '€';
    const poundCurrencySign = '£';

    await homePage.clickFirstProductElem();
    let price = await productPage.getProductPrice();
    await expect(price.includes(defaultCurrencySign)).toBe(true);

    await productPage.headerDetails.openCurrencyDropdown();

    await productPage.headerDetails.selectEuroCurrency();
    price = await productPage.getProductPrice();
    await expect(price.includes(euroCurrencySign)).toBe(true);

    await productPage.headerDetails.openCurrencyDropdown();

    await productPage.headerDetails.selectPoundCurrency();

    price = await productPage.getProductPrice();
    await expect(price.includes(poundCurrencySign)).toBe(true);
  });
});
