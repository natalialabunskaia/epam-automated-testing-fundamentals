const { When, Then } = require('@wdio/cucumber-framework');

const HomePage = require('../../po/pages/home.page');
const ProductPage = require('../../po/pages/product.page');

const homePage = new HomePage();
const productPage = new ProductPage();

When('I search for the first featured product by its name', async function () {
  this.productName = await homePage.getFirstProductName();

  await homePage.navbar.searchForProduct(this.productName);
});

Then('the product title should be displayed', async () => {
  await expect(productPage.productTitle).toBeDisplayed();
});

Then('the product title should match the searched product name', async function () {
  await expect(productPage.productTitle).toHaveText(this.productName);
});
