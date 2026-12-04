const { When, Then } = require('@wdio/cucumber-framework');
const HomePage = require('../../po/pages/home.page');
const ProductPage = require('../../po/pages/product.page');

const homePage = new HomePage();
const productPage = new ProductPage();

When('I open the first featured product', async () => {
  await homePage.clickFirstProductElem();
});
Then('the product price should contain "$"', async () => {
  const price = await productPage.getProductPrice();
  const defaultCurrencySign = '$';
  await expect(price.includes(defaultCurrencySign)).toBe(true);
});
When('I open the currency dropdown and select the Euro currency', async () => {
  await productPage.headerDetails.openCurrencyDropdown();
  await productPage.headerDetails.selectEuroCurrency();
});
Then('the product price should contain "€"', async () => {
  const euroCurrencySign = '€';
  const price = await productPage.getProductPrice();
  await expect(price.includes(euroCurrencySign)).toBe(true);
});
When('I open the currency dropdown and select the Pound currency', async () => {
  await productPage.headerDetails.openCurrencyDropdown();

  await productPage.headerDetails.selectPoundCurrency();
});
Then('the product price should contain "£"', async () => {
  const poundCurrencySign = '£';
  const price = await productPage.getProductPrice();
  await expect(price.includes(poundCurrencySign)).toBe(true);
});
