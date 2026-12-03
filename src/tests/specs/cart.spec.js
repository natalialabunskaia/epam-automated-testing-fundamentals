const HomePage = require('../../po/pages/home.page');
const CartPage = require('../../po/pages/cart.page');

const homePage = new HomePage();
const cartPage = new CartPage();

describe('cart tests', () => {
  beforeEach(async () => {
    await homePage.open();
  });

  it('Verify that a user can add a product to the cart', async () => {
    const productName = await homePage.getFirstProductName();

    await homePage.clickFirstProductAddToCartBtn();
    await homePage.clickGoToCartBtn();

    await expect(cartPage.heading).toBeDisplayed();
    await expect(cartPage.heading).toHaveText('Shopping Cart', {
      ignoreCase: true,
    });

    const cartProduct = await cartPage.getCartProduct(productName);

    await expect(cartProduct).toBeDisplayed();
    await expect(cartProduct).toHaveText(productName, { ignoreCase: true });
  });
});
