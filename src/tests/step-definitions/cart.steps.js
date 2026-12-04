const { When, Then } = require('@wdio/cucumber-framework');
const HomePage = require('../../po/pages/home.page');
const CartPage = require('../../po/pages/cart.page');

const homePage = new HomePage();
const cartPage = new CartPage();

When('I add the first featured product to the cart', async () => {
  this.productName = await homePage.getFirstProductName();

  await homePage.clickFirstProductAddToCartBtn();
});
Then('I open the shopping cart', async () => {
  await homePage.clickGoToCartBtn();
});
Then('the heading of the Cart page should be displayed', async () => {
  await expect(cartPage.heading).toBeDisplayed();
});
Then('the heading should be equal to "Shopping Cart"', async () => {
  await expect(cartPage.heading).toHaveText('Shopping Cart', {
    ignoreCase: true,
  });
});
Then('the selected product should be displayed in the cart', async () => {
  const cartProduct = await cartPage.getCartProduct(this.productName);

  await expect(cartProduct).toBeDisplayed();
});
Then('the product name should match the selected product name', async () => {
  const cartProduct = await cartPage.getCartProduct(this.productName);

  await expect(cartProduct).toHaveText(this.productName, { ignoreCase: true });
});
