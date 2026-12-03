const HomePage = require('../../po/pages/home.page');

const homePage = new HomePage();

describe('filter tests', () => {
  beforeEach(async () => {
    await homePage.open();
  });

  it('Verify that a user can filter products by category', async () => {
    const categoryNames = await homePage.categoryMenu.getCategoryNames();

    for (const categoryName of categoryNames) {
      await homePage.categoryMenu.clickCategory(categoryName);

      await expect(homePage.heading).toBeDisplayed();
      await expect(homePage.heading).toHaveText(categoryName, {
        ignoreCase: true,
      });
    }
  });
});
