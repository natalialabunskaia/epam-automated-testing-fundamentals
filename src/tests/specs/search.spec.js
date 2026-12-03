const HomePage = require('../../po/pages/home.page');
const ProductPage = require('../../po/pages/product.page');

const homePage = new HomePage();
const productPage = new ProductPage();

describe('search tests', () => {
  beforeEach(async () => {
    await homePage.open();
  });

  it('Verify that a user can search for a product by its name', async () => {
    const productName = await homePage.getFirstProductName();

    await homePage.navbar.searchForProduct(productName);

    await expect(productPage.productTitle).toBeDisplayed();
    await expect(productPage.productTitle).toHaveText(productName);
  });
});
